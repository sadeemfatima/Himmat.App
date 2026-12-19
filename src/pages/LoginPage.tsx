import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { getSafeRedirectPath, isValidEmail } from '../utils/auth';

type LoginField = 'email' | 'password';
type LoginErrors = Partial<Record<LoginField, string>>;

interface RedirectState {
  from?: string;
  reason?: string;
}

export function LoginPage() {
  const { login } = useHimmat();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectState = (location.state as RedirectState | null) ?? null;
  const targetPath = getSafeRedirectPath(redirectState?.from, '/home');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function clearFieldError(field: LoginField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: LoginErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Enter your email';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email';
    }

    if (!password) {
      nextErrors.password = 'Enter your password';
    } else if (password.length < 6) {
      nextErrors.password = 'At least 6 characters';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.password) passwordRef.current?.focus();
      return;
    }

    const result = login(email, password);
    if (!result.ok && result.fieldError) {
      setErrors({ [result.fieldError.field]: result.fieldError.message });
      if (result.fieldError.field === 'email') emailRef.current?.focus();
      else passwordRef.current?.focus();
      return;
    }

    navigate(targetPath, { replace: true });
  }

  return (
    <div className="min-h-full bg-white px-4 py-6 text-left flex flex-col justify-between">
      <div className="space-y-5">
        {redirectState?.reason && (
          <p
            role="status"
            aria-live="polite"
            className="rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] px-4 py-3 text-[12px] text-[#111827]"
          >
            Log in for <span className="font-semibold">{redirectState.reason}</span>.
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="login-email"
              className="block text-[14px] font-medium text-[#111827]"
            >
              Email
            </label>
            <input
              ref={emailRef}
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearFieldError('email');
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              placeholder="you@university.edu.pk"
              className={`field-input ${errors.email ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
            />
            {errors.email && (
              <p
                id="login-email-error"
                role="alert"
                className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
              >
                <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="login-password"
              className="block text-[14px] font-medium text-[#111827]"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                ref={passwordRef}
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  clearFieldError('password');
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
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
                id="login-password-error"
                role="alert"
                className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
              >
                <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full mt-2">
            Log in
          </button>
        </form>
      </div>

      <p className="text-[14px] text-[#6B7280] pt-5 mt-6 border-t border-[#E5E7EB] text-center">
        New here?{' '}
        <Link
          to="/signup"
          state={redirectState}
          className="inline-flex items-center min-h-[44px] px-1 font-medium text-[#0B6B4F] underline underline-offset-4 hover:text-[#08523D]"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
