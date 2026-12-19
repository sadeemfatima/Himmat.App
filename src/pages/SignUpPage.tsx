import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import {
  USER_ROLES,
  evaluatePasswordStrength,
  getSafeRedirectPath,
  isValidEmail,
} from '../utils/auth';
import type { UserRole } from '../utils/auth';

type SignUpField = 'fullName' | 'email' | 'password' | 'confirmPassword' | 'role';
type SignUpErrors = Partial<Record<SignUpField, string>>;

interface RedirectState {
  from?: string;
  reason?: string;
}

export function SignUpPage() {
  const { signup } = useHimmat();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectState = (location.state as RedirectState | null) ?? null;
  const targetPath = getSafeRedirectPath(redirectState?.from, '/home');

  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const firstRoleRef = useRef<HTMLInputElement>(null);

  const strength = evaluatePasswordStrength(password);

  function clearFieldError(field: SignUpField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validateStep1(): boolean {
    const nextErrors: SignUpErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter your name';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'At least 2 characters';
    }

    if (!email.trim()) {
      nextErrors.email = 'Enter your email';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      return false;
    }

    return true;
  }

  function handleNext() {
    if (validateStep1()) {
      setStep(2);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step === 1) {
      handleNext();
      return;
    }

    const nextErrors: SignUpErrors = {};

    if (!password) {
      nextErrors.password = 'Create a password';
    } else if (password.length < 8) {
      nextErrors.password = 'At least 8 characters';
    } else if (!/\d/.test(password)) {
      nextErrors.password = 'Include at least 1 number';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    if (!role) {
      nextErrors.role = 'Choose a role';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.password) passwordRef.current?.focus();
      else if (nextErrors.confirmPassword) confirmRef.current?.focus();
      else if (nextErrors.role) firstRoleRef.current?.focus();
      return;
    }

    const result = signup({
      fullName,
      email,
      password,
      role: role as UserRole,
    });

    if (!result.ok && result.fieldError) {
      setErrors({ [result.fieldError.field]: result.fieldError.message });
      if (result.fieldError.field === 'email') {
        setStep(1);
        window.setTimeout(() => emailRef.current?.focus(), 0);
      } else {
        passwordRef.current?.focus();
      }
      return;
    }

    navigate(targetPath, { replace: true });
  }

  return (
    <div className="min-h-full bg-white px-4 py-6 text-left flex flex-col justify-between">
      <div className="space-y-6">
        <div className="space-y-2" aria-live="polite">
          <p className="text-[12px] font-medium text-[#6B7280] tabular-nums">
            Step {step} of 2
          </p>
          <div className="h-1.5 w-full rounded-[4px] bg-[#E5E7EB] overflow-hidden">
            <div
              className="h-full bg-[#0B6B4F] transition-all duration-150"
              style={{ width: step === 1 ? '50%' : '100%' }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {step === 1 ? (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="signup-name"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Full name
                </label>
                <input
                  ref={fullNameRef}
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    clearFieldError('fullName');
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'signup-name-error' : undefined}
                  placeholder="Ayesha Siddiqui"
                  className={`field-input ${errors.fullName ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
                />
                {errors.fullName && (
                  <p
                    id="signup-name-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="signup-email"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearFieldError('email');
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'signup-email-error' : undefined}
                  placeholder="you@university.edu.pk"
                  className={`field-input ${errors.email ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
                />
                {errors.email && (
                  <p
                    id="signup-email-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <button type="submit" className="btn-primary w-full mt-2">
                Next
              </button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="signup-password"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    ref={passwordRef}
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => {
                      const nextVal = event.target.value;
                      setPassword(nextVal);
                      clearFieldError('password');
                      if (confirmPassword && nextVal === confirmPassword) {
                        clearFieldError('confirmPassword');
                      }
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'signup-password-error' : undefined
                    }
                    className={`field-input pr-12 ${
                      errors.password ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff size={17} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={17} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p
                    id="signup-password-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.password}</span>
                  </p>
                )}

                {password.length > 0 && (
                  <div
                    role="progressbar"
                    aria-label="Password strength"
                    aria-valuenow={strength.score}
                    aria-valuemin={0}
                    aria-valuemax={4}
                    className="grid grid-cols-4 gap-1.5 pt-1"
                  >
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className="h-1.5 rounded-[4px] transition-colors"
                        style={{
                          backgroundColor:
                            strength.score >= level ? strength.barColor : '#E5E7EB',
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="signup-confirm"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Confirm password
                </label>
                <div className="relative flex items-center">
                  <input
                    ref={confirmRef}
                    id="signup-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      clearFieldError('confirmPassword');
                    }}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
                    className={`field-input pr-12 ${
                      errors.confirmPassword ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    aria-pressed={showConfirm}
                    className="absolute right-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    {showConfirm ? (
                      <EyeOff size={17} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={17} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p
                    id="signup-confirm-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                )}
              </div>

              <fieldset
                aria-describedby={errors.role ? 'signup-role-error' : undefined}
                className="space-y-2 border-0 p-0 m-0"
              >
                <legend className="text-[14px] font-medium text-[#111827] mb-2">Role</legend>
                <div className="grid grid-cols-3 gap-2">
                  {USER_ROLES.map((item, idx) => {
                    const selected = role === item.value;
                    return (
                      <label
                        key={item.value}
                        className={`flex items-center justify-center min-h-[44px] px-2 py-2.5 rounded-[10px] border cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#0B6B4F] bg-[#F7F8FA] text-[#111827]'
                            : errors.role
                              ? 'border-[#B42318] bg-white'
                              : 'border-[#E5E7EB] bg-white hover:border-[#6B7280]'
                        }`}
                      >
                        <input
                          ref={idx === 0 ? firstRoleRef : undefined}
                          type="radio"
                          name="role"
                          value={item.value}
                          checked={selected}
                          onChange={() => {
                            setRole(item.value);
                            clearFieldError('role');
                          }}
                          className="sr-only"
                        />
                        <span className="text-[12px] font-medium text-[#111827]">{item.value}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.role && (
                  <p
                    id="signup-role-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                  >
                    <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{errors.role}</span>
                  </p>
                )}
              </fieldset>

              <div className="flex flex-col items-center gap-2 pt-2">
                <button type="submit" className="btn-primary w-full">
                  Create account
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 cursor-pointer"
                >
                  Back
                </button>
              </div>
            </>
          )}
        </form>
      </div>

      {step === 1 && (
        <p className="text-[14px] text-[#6B7280] pt-5 mt-6 border-t border-[#E5E7EB] text-center">
          Have an account?{' '}
          <Link
            to="/login"
            state={redirectState}
            className="inline-flex items-center min-h-[44px] px-1 font-medium text-[#0B6B4F] underline underline-offset-4 hover:text-[#08523D]"
          >
            Log in
          </Link>
        </p>
      )}
    </div>
  );
}
