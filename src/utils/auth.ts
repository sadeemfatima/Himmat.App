export type UserRole = 'Backer' | 'Student creator' | 'Startup founder';

export interface AuthUser {
  id: string;
  fullName: string;
  firstName: string;
  email: string;
  role: UserRole;
  university?: string;
  createdAt: string;
}

export interface StoredAccount extends AuthUser {
  passwordHash: string;
}

export const USER_ROLES: { value: UserRole; description: string }[] = [
  { value: 'Backer', description: 'Support student campaigns.' },
  { value: 'Student creator', description: 'Launch class or lab projects.' },
  { value: 'Startup founder', description: 'Fund campus startups.' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function extractFirstName(fullName: string): string {
  const cleaned = fullName.trim();
  if (!cleaned) return 'Member';
  return cleaned.split(/\s+/)[0];
}

export function deriveNameFromEmail(email: string): { fullName: string; firstName: string } {
  const local = email.split('@')[0] ?? 'Member';
  const parts = local
    .replace(/[._-]+/g, ' ')
    .replace(/\d+/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());

  if (parts.length === 0) {
    return { fullName: 'Himmat Member', firstName: 'Member' };
  }
  return {
    fullName: parts.join(' '),
    firstName: parts[0],
  };
}

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Enter a password' | 'Too weak' | 'Fair' | 'Good' | 'Strong';
  barColor: string;
  hasMinLength: boolean;
  hasNumber: boolean;
  hasUpperAndLower: boolean;
  hasSymbol: boolean;
}

export function evaluatePasswordStrength(password: string): PasswordStrength {
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUpperAndLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (!password) {
    return {
      score: 0,
      label: 'Enter a password',
      barColor: '#E5E7EB',
      hasMinLength: false,
      hasNumber: false,
      hasUpperAndLower: false,
      hasSymbol: false,
    };
  }

  let score = 0;
  if (password.length >= 6) score += 1;
  if (hasMinLength && hasNumber) score += 1;
  if (hasMinLength && hasNumber && hasUpperAndLower) score += 1;
  if (hasMinLength && hasNumber && hasSymbol && password.length >= 10) score += 1;

  const clamped = Math.min(4, Math.max(1, score)) as 1 | 2 | 3 | 4;

  const map: Record<1 | 2 | 3 | 4, { label: PasswordStrength['label']; barColor: string }> = {
    1: { label: 'Too weak', barColor: '#B42318' },
    2: { label: 'Fair', barColor: '#6B7280' },
    3: { label: 'Good', barColor: '#0B6B4F' },
    4: { label: 'Strong', barColor: '#0B6B4F' },
  };

  return {
    score: clamped,
    label: map[clamped].label,
    barColor: map[clamped].barColor,
    hasMinLength,
    hasNumber,
    hasUpperAndLower,
    hasSymbol,
  };
}

/**
 * Demo-only client-side hash so passwords are never stored as plaintext in localStorage.
 * Note: This is an HCI frontend prototype with no backend authentication server.
 */
export function hashDemoPassword(email: string, password: string): string {
  const input = `himmat-demo:${email.trim().toLowerCase()}:${password}`;
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export function getSafeRedirectPath(candidate: unknown, fallback = '/dashboard'): string {
  if (typeof candidate !== 'string') return fallback;
  if (!candidate.startsWith('/') || candidate.startsWith('//')) return fallback;
  if (candidate.startsWith('/login') || candidate.startsWith('/signup')) return fallback;
  return candidate;
}
