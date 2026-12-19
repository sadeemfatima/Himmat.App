import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { SEED_PROJECTS } from '../data/seedProjects';
import type {
  DonationRecord,
  PaymentMethod,
  Project,
  ProjectCategory,
  ToastMessage,
  ToastTone,
} from '../types/himmat';
import {
  deriveNameFromEmail,
  extractFirstName,
  hashDemoPassword,
} from '../utils/auth';
import type { AuthUser, StoredAccount, UserRole } from '../utils/auth';

const STORAGE_KEYS = {
  savedIds: 'himmat_saved_project_ids_v1',
  currentUser: 'himmat_current_user_v1',
  accounts: 'himmat_accounts_v1',
  donations: 'himmat_donations_v1',
  userCampaigns: 'himmat_user_campaigns_v1',
  guestMode: 'himmat_guest_mode_v1',
};

interface AuthActionResult {
  ok: boolean;
  fieldError?: {
    field: 'email' | 'password';
    message: string;
  };
}

interface AddDonationInput {
  projectId: string;
  amountPkr: number;
  paymentMethod: PaymentMethod;
  rawAccountNumber: string;
  anonymous: boolean;
}

interface CreateCampaignInput {
  title: string;
  category: ProjectCategory;
  goalPkr: number;
  daysLeft: number;
  university: string;
  description: string;
  coverColor: string;
}

interface UpdateProfileInput {
  fullName: string;
  role: UserRole;
  university: string;
}

interface HimmatContextValue {
  projects: Project[];
  userCampaigns: Project[];
  createCampaign: (input: CreateCampaignInput) => Project;
  savedIds: string[];
  isSaved: (projectId: string) => boolean;
  toggleSaveProject: (projectId: string) => void;
  getProjectById: (projectId: string) => Project | undefined;
  donations: DonationRecord[];
  userDonations: DonationRecord[];
  addDonation: (input: AddDonationInput) => DonationRecord | null;
  getDonationByReceipt: (receiptNumber: string) => DonationRecord | undefined;
  user: AuthUser | null;
  login: (email: string, password: string) => AuthActionResult;
  signup: (payload: {
    fullName: string;
    email: string;
    password: string;
    role: UserRole;
  }) => AuthActionResult;
  updateProfile: (input: UpdateProfileInput) => void;
  logout: () => void;
  isGuest: boolean;
  enterAsGuest: () => void;
  toasts: ToastMessage[];
  showToast: (text: string, tone?: ToastTone) => void;
  dismissToast: (id: string) => void;
}

const HimmatContext = createContext<HimmatContextValue | undefined>(undefined);

function readSavedIdsFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.savedIds);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function readCurrentUserFromStorage(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.currentUser);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (
      parsed &&
      typeof parsed.id === 'string' &&
      typeof parsed.email === 'string' &&
      typeof parsed.firstName === 'string' &&
      typeof parsed.fullName === 'string' &&
      typeof parsed.role === 'string'
    ) {
      return parsed as AuthUser;
    }
    return null;
  } catch {
    return null;
  }
}

function readAccountsFromStorage(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.accounts);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function writeAccountsToStorage(accounts: StoredAccount[]) {
  try {
    window.localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
  } catch {
    // Ignore storage errors gracefully.
  }
}

function readDonationsFromStorage(): DonationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.donations);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DonationRecord[]) : [];
  } catch {
    return [];
  }
}

function readUserCampaignsFromStorage(): Project[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.userCampaigns);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Project[]) : [];
  } catch {
    return [];
  }
}

function maskAccountNumber(method: PaymentMethod, raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (method === 'Card') {
    const last4 = digits.slice(-4);
    return `•••• •••• •••• ${last4}`;
  }
  const start = digits.slice(0, 2);
  const end = digits.slice(-4);
  return `${start}•••••${end}`;
}

function generateReceiptNumber(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `HMT-${year}-${suffix}`;
}

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  return `${base || 'campaign'}-${Date.now().toString(36)}`;
}

export function HimmatProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(() => readSavedIdsFromStorage());
  const [user, setUser] = useState<AuthUser | null>(() => readCurrentUserFromStorage());
  const [donations, setDonations] = useState<DonationRecord[]>(() => readDonationsFromStorage());
  const [createdCampaigns, setCreatedCampaigns] = useState<Project[]>(() =>
    readUserCampaignsFromStorage(),
  );
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.guestMode) === 'true';
    } catch {
      return false;
    }
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Combine user-created campaigns (newest first) with seed projects + accumulate persisted donations.
  const projects = useMemo<Project[]>(() => {
    const totalsByProject = new Map<string, { amount: number; count: number }>();
    for (const donation of donations) {
      const current = totalsByProject.get(donation.projectId) ?? { amount: 0, count: 0 };
      totalsByProject.set(donation.projectId, {
        amount: current.amount + donation.amountPkr,
        count: current.count + 1,
      });
    }

    return [...createdCampaigns, ...SEED_PROJECTS].map((base) => {
      const extra = totalsByProject.get(base.id);
      if (!extra) return base;
      return {
        ...base,
        raisedPkr: base.raisedPkr + extra.amount,
        backersCount: base.backersCount + extra.count,
      };
    });
  }, [createdCampaigns, donations]);

  const userCampaigns = useMemo<Project[]>(() => {
    if (!user) return [];
    return projects.filter((project) => project.creatorUserId === user.id);
  }, [projects, user]);

  const userDonations = useMemo<DonationRecord[]>(() => {
    if (!user) return [];
    return donations.filter((donation) => donation.donorUserId === user.id);
  }, [donations, user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors.
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(donations));
    } catch {
      // Ignore storage errors.
    }
  }, [donations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.userCampaigns, JSON.stringify(createdCampaigns));
    } catch {
      // Ignore storage errors.
    }
  }, [createdCampaigns]);

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.currentUser);
      }
    } catch {
      // Ignore storage errors.
    }
  }, [user]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, tone: ToastTone = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4000);
    },
    [dismissToast],
  );

  const isSaved = useCallback(
    (projectId: string) => savedIds.includes(projectId),
    [savedIds],
  );

  const toggleSaveProject = useCallback(
    (projectId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(projectId);
        if (exists) {
          showToast('Removed', 'info');
          return prev.filter((id) => id !== projectId);
        }
        showToast('Saved', 'success');
        return [...prev, projectId];
      });
    },
    [showToast],
  );

  const getProjectById = useCallback(
    (projectId: string) => projects.find((item) => item.id === projectId),
    [projects],
  );

  const createCampaign = useCallback(
    (input: CreateCampaignInput): Project => {
      const trimmedTitle = input.title.trim();
      const trimmedDesc = input.description.trim();
      const trimmedUni = input.university.trim();
      const creatorName = user?.fullName ?? 'Himmat Creator';
      const tagline =
        trimmedDesc.length > 130 ? `${trimmedDesc.slice(0, 127).trim()}...` : trimmedDesc;

      const newProject: Project = {
        id: slugifyTitle(trimmedTitle),
        title: trimmedTitle,
        creator: creatorName,
        creatorUserId: user?.id ?? 'guest',
        teamName: `${creatorName} Team`,
        university: trimmedUni,
        city: 'Pakistan',
        category: input.category,
        goalPkr: Math.round(input.goalPkr),
        raisedPkr: 0,
        backersCount: 0,
        daysLeft: Math.round(input.daysLeft),
        tagline,
        description: trimmedDesc,
        story: [trimmedDesc],
        updates: [],
        milestones: [
          {
            title: 'Campaign launched on Himmat',
            target: 'Day 1',
            completed: true,
          },
          {
            title: 'Prototype build and testing phase',
            target: `Day ${Math.max(2, Math.round(input.daysLeft / 2))}`,
            completed: false,
          },
        ],
        imageUrl: '',
        imageAlt: `${trimmedTitle} — ${input.category} campaign cover banner`,
        coverColor: input.coverColor,
        createdAt: new Date().toISOString(),
      };

      setCreatedCampaigns((prev) => [newProject, ...prev]);
      showToast('Campaign published', 'success');
      return newProject;
    },
    [user, showToast],
  );

  const addDonation = useCallback(
    (input: AddDonationInput): DonationRecord | null => {
      const project = projects.find((item) => item.id === input.projectId);
      if (!project) return null;

      const record: DonationRecord = {
        id: `don-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        receiptNumber: generateReceiptNumber(),
        projectId: project.id,
        projectTitle: project.title,
        amountPkr: Math.round(input.amountPkr),
        paymentMethod: input.paymentMethod,
        maskedAccount: maskAccountNumber(input.paymentMethod, input.rawAccountNumber),
        anonymous: input.anonymous,
        donorName: input.anonymous ? 'Anonymous supporter' : user?.fullName ?? 'Himmat Member',
        donorUserId: user?.id ?? 'guest',
        createdAt: new Date().toISOString(),
      };

      setDonations((prev) => [record, ...prev]);
      showToast('Donation received', 'success');
      return record;
    },
    [projects, user, showToast],
  );

  const getDonationByReceipt = useCallback(
    (receiptNumber: string) =>
      donations.find((item) => item.receiptNumber === receiptNumber),
    [donations],
  );

  const login = useCallback(
    (email: string, password: string): AuthActionResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const accounts = readAccountsFromStorage();
      const existing = accounts.find((acc) => acc.email.toLowerCase() === normalizedEmail);

      if (existing) {
        const candidateHash = hashDemoPassword(normalizedEmail, password);
        if (candidateHash !== existing.passwordHash) {
          return {
            ok: false,
            fieldError: {
              field: 'password',
              message: 'Incorrect password',
            },
          };
        }

        const safeUser: AuthUser = {
          id: existing.id,
          fullName: existing.fullName,
          firstName: existing.firstName,
          email: existing.email,
          role: existing.role,
          university: existing.university,
          createdAt: existing.createdAt,
        };
        setUser(safeUser);
        showToast('Welcome back', 'success');
        return { ok: true };
      }

      const { fullName, firstName } = deriveNameFromEmail(normalizedEmail);
      const demoUser: AuthUser = {
        id: `demo-${normalizedEmail}`,
        fullName,
        firstName,
        email: normalizedEmail,
        role: 'Backer',
        createdAt: new Date().toISOString(),
      };
      setUser(demoUser);
      showToast('Signed in', 'success');
      return { ok: true };
    },
    [showToast],
  );

  const signup = useCallback(
    (payload: {
      fullName: string;
      email: string;
      password: string;
      role: UserRole;
    }): AuthActionResult => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const accounts = readAccountsFromStorage();
      const alreadyExists = accounts.some((acc) => acc.email.toLowerCase() === normalizedEmail);

      if (alreadyExists) {
        return {
          ok: false,
          fieldError: {
            field: 'email',
            message: 'Email already exists',
          },
        };
      }

      const fullName = payload.fullName.trim();
      const firstName = extractFirstName(fullName);
      const safeUser: AuthUser = {
        id: `user-${Date.now()}`,
        fullName,
        firstName,
        email: normalizedEmail,
        role: payload.role,
        createdAt: new Date().toISOString(),
      };

      const stored: StoredAccount = {
        ...safeUser,
        passwordHash: hashDemoPassword(normalizedEmail, payload.password),
      };

      writeAccountsToStorage([...accounts, stored]);
      setUser(safeUser);
      showToast('Account created', 'success');
      return { ok: true };
    },
    [showToast],
  );

  const updateProfile = useCallback(
    (input: UpdateProfileInput) => {
      if (!user) return;
      const fullName = input.fullName.trim();
      const firstName = extractFirstName(fullName);
      const university = input.university.trim();

      const updatedUser: AuthUser = {
        ...user,
        fullName,
        firstName,
        role: input.role,
        university,
      };

      setUser(updatedUser);

      // Keep stored account record in sync if one exists.
      const accounts = readAccountsFromStorage();
      const hasAccount = accounts.some((acc) => acc.email.toLowerCase() === user.email.toLowerCase());
      if (hasAccount) {
        writeAccountsToStorage(
          accounts.map((acc) =>
            acc.email.toLowerCase() === user.email.toLowerCase()
              ? { ...acc, fullName, firstName, role: input.role, university }
              : acc,
          ),
        );
      }

      showToast('Changes saved', 'success');
    },
    [user, showToast],
  );

  const enterAsGuest = useCallback(() => {
    setIsGuest(true);
    try {
      window.localStorage.setItem(STORAGE_KEYS.guestMode, 'true');
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsGuest(false);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.guestMode);
    } catch {
      // Ignore storage errors.
    }
    showToast('Logged out', 'info');
  }, [showToast]);

  const value = useMemo<HimmatContextValue>(
    () => ({
      projects,
      userCampaigns,
      createCampaign,
      savedIds,
      isSaved,
      toggleSaveProject,
      getProjectById,
      donations,
      userDonations,
      addDonation,
      getDonationByReceipt,
      user,
      login,
      signup,
      updateProfile,
      logout,
      isGuest,
      enterAsGuest,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      projects,
      userCampaigns,
      createCampaign,
      savedIds,
      isSaved,
      toggleSaveProject,
      getProjectById,
      donations,
      userDonations,
      addDonation,
      getDonationByReceipt,
      user,
      login,
      signup,
      updateProfile,
      logout,
      isGuest,
      enterAsGuest,
      toasts,
      showToast,
      dismissToast,
    ],
  );

  return <HimmatContext.Provider value={value}>{children}</HimmatContext.Provider>;
}

export function useHimmat(): HimmatContextValue {
  const ctx = useContext(HimmatContext);
  if (!ctx) {
    throw new Error('useHimmat must be used within HimmatProvider');
  }
  return ctx;
}
