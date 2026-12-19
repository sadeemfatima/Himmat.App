import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ChevronRight, HelpCircle, LayoutDashboard, LogOut } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { USER_ROLES } from '../utils/auth';
import type { UserRole } from '../utils/auth';

type ProfileField = 'fullName' | 'role' | 'university';
type ProfileErrors = Partial<Record<ProfileField, string>>;

export function ProfilePage() {
  const { user, updateProfile, logout } = useHimmat();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [role, setRole] = useState<UserRole>(user?.role ?? 'Backer');
  const [university, setUniversity] = useState(user?.university ?? '');
  const [errors, setErrors] = useState<ProfileErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const universityRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  function clearFieldError(field: ProfileField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ProfileErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter your name';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'At least 2 characters';
    }

    if (!role) {
      nextErrors.role = 'Choose a role';
    }

    if (!university.trim()) {
      nextErrors.university = 'Enter your university';
    } else if (university.trim().length < 2) {
      nextErrors.university = 'At least 2 characters';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.university) universityRef.current?.focus();
      return;
    }

    updateProfile({ fullName, role, university });
    setErrors({});
  }

  function handleLogout() {
    logout();
    navigate('/welcome');
  }

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <nav
        aria-label="Account shortcuts"
        className="bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden"
      >
        <Link
          to="/dashboard"
          className="flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] hover:bg-[#F7F8FA] transition-colors"
        >
          <span className="flex items-center gap-3 text-[14px] font-medium text-[#111827]">
            <LayoutDashboard size={17} strokeWidth={1.75} className="text-[#0B6B4F]" aria-hidden="true" />
            <span>Dashboard</span>
          </span>
          <ChevronRight size={17} strokeWidth={1.75} className="text-[#9CA3AF]" aria-hidden="true" />
        </Link>
        <Link
          to="/how-it-works"
          className="flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] hover:bg-[#F7F8FA] transition-colors"
        >
          <span className="flex items-center gap-3 text-[14px] font-medium text-[#111827]">
            <HelpCircle size={17} strokeWidth={1.75} className="text-[#0B6B4F]" aria-hidden="true" />
            <span>Help</span>
          </span>
          <ChevronRight size={17} strokeWidth={1.75} className="text-[#9CA3AF]" aria-hidden="true" />
        </Link>
      </nav>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-xl border border-[#E5E7EB] p-4 space-y-4"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="profile-email"
            className="block text-[14px] font-medium text-[#111827]"
          >
            Email
          </label>
          <input
            id="profile-email"
            type="email"
            value={user.email}
            readOnly
            aria-readonly="true"
            className="field-input bg-[#F7F8FA] text-[#6B7280] cursor-not-allowed"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-name"
            className="block text-[14px] font-medium text-[#111827]"
          >
            Name
          </label>
          <input
            ref={nameRef}
            id="profile-name"
            type="text"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              clearFieldError('fullName');
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'profile-name-error' : undefined}
            className={`field-input ${errors.fullName ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
          />
          {errors.fullName && (
            <p
              id="profile-name-error"
              role="alert"
              className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
            >
              <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-role"
            className="block text-[14px] font-medium text-[#111827]"
          >
            Role
          </label>
          <select
            id="profile-role"
            value={role}
            onChange={(event) => {
              setRole(event.target.value as UserRole);
              clearFieldError('role');
            }}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? 'profile-role-error' : undefined}
            className="field-input cursor-pointer"
          >
            {USER_ROLES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.value}
              </option>
            ))}
          </select>
          {errors.role && (
            <p
              id="profile-role-error"
              role="alert"
              className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
            >
              <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errors.role}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-university"
            className="block text-[14px] font-medium text-[#111827]"
          >
            University
          </label>
          <input
            ref={universityRef}
            id="profile-university"
            type="text"
            value={university}
            onChange={(event) => {
              setUniversity(event.target.value);
              clearFieldError('university');
            }}
            aria-invalid={Boolean(errors.university)}
            aria-describedby={errors.university ? 'profile-uni-error' : undefined}
            placeholder="LUMS, Lahore"
            className={`field-input ${errors.university ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
          />
          {errors.university && (
            <p
              id="profile-uni-error"
              role="alert"
              className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
            >
              <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errors.university}</span>
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-col items-center gap-2">
          <button type="submit" className="btn-primary w-full">
            Save
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 text-[14px] font-medium text-[#B42318] underline underline-offset-4 cursor-pointer"
          >
            <LogOut size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </form>
    </div>
  );
}
