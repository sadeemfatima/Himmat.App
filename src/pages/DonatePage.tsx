import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, CreditCard, Heart, Smartphone } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { getProjectFundingStatus } from '../data/seedProjects';
import type { PaymentMethod } from '../types/himmat';
import { DonateSteps } from '../components/DonateSteps';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];
const MIN_DONATION = 100;
const MAX_DONATION = 1000000;

const PAYMENT_METHODS: PaymentMethod[] = ['JazzCash', 'Easypaisa', 'Card'];

type DonateField = 'amount' | 'accountNumber';
type DonateErrors = Partial<Record<DonateField, string>>;

function formatCardDisplay(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatMobileDisplay(value: string): string {
  return value.replace(/\D/g, '').slice(0, 11);
}

export function DonatePage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { getProjectById, projects, addDonation } = useHimmat();

  const defaultOpenProject =
    projects.find((item) => !getProjectFundingStatus(item).isClosed) ?? projects[0];
  const [selectedProjectId, setSelectedProjectId] = useState(
    id ?? defaultOpenProject?.id ?? '',
  );

  const project = id ? getProjectById(id) : getProjectById(selectedProjectId);

  const [amountInput, setAmountInput] = useState('1000');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('JazzCash');
  const [accountNumber, setAccountNumber] = useState('');
  const [hideName, setHideName] = useState(false);
  const [engagedPaymentStep, setEngagedPaymentStep] = useState(false);
  const [errors, setErrors] = useState<DonateErrors>({});

  const amountRef = useRef<HTMLInputElement>(null);
  const accountRef = useRef<HTMLInputElement>(null);

  if (!project) {
    return (
      <section className="px-4 py-10 text-left">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-4">
          <p className="text-[14px] text-[#6B7280]">Project not found.</p>
          <Link to="/explore" className="btn-primary w-full">
            Explore
          </Link>
        </div>
      </section>
    );
  }

  const fundingStatus = getProjectFundingStatus(project);
  const parsedAmount = Number(amountInput.replace(/,/g, '').trim());
  const hasValidPreviewAmount =
    Number.isFinite(parsedAmount) && parsedAmount >= MIN_DONATION && parsedAmount <= MAX_DONATION;
  const activeStep = hasValidPreviewAmount && engagedPaymentStep ? 'payment' : 'amount';

  const isCard = paymentMethod === 'Card';
  const accountLabel = isCard ? 'Card number' : `${paymentMethod} number`;
  const accountPlaceholder = isCard ? '16 digits' : '03XXXXXXXXX';

  function clearFieldError(field: DonateField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleMethodChange(nextMethod: PaymentMethod) {
    const switchingCategory =
      (paymentMethod === 'Card') !== (nextMethod === 'Card');
    setPaymentMethod(nextMethod);
    setEngagedPaymentStep(true);
    clearFieldError('accountNumber');
    if (switchingCategory) {
      setAccountNumber('');
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!project || fundingStatus.isClosed) return;

    const nextErrors: DonateErrors = {};
    const trimmedAmount = amountInput.replace(/,/g, '').trim();
    const numericAmount = Number(trimmedAmount);

    if (!trimmedAmount) {
      nextErrors.amount = 'Enter an amount';
    } else if (!Number.isFinite(numericAmount) || !/^\d+(\.\d{1,2})?$/.test(trimmedAmount)) {
      nextErrors.amount = 'Enter a valid amount';
    } else if (numericAmount < MIN_DONATION) {
      nextErrors.amount = `Minimum Rs ${MIN_DONATION}`;
    } else if (numericAmount > MAX_DONATION) {
      nextErrors.amount = `Maximum Rs ${MAX_DONATION.toLocaleString('en-PK')}`;
    }

    const digitsOnly = accountNumber.replace(/\D/g, '');
    if (!digitsOnly) {
      nextErrors.accountNumber = isCard
        ? 'Enter 16-digit card number'
        : `Enter ${paymentMethod} number`;
    } else if (isCard) {
      if (digitsOnly.length !== 16) {
        nextErrors.accountNumber = 'Card must be 16 digits';
      }
    } else if (!/^03\d{9}$/.test(digitsOnly)) {
      nextErrors.accountNumber = 'Use 11 digits starting with 03';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.amount) {
        amountRef.current?.focus();
      } else if (nextErrors.accountNumber) {
        setEngagedPaymentStep(true);
        accountRef.current?.focus();
      }
      return;
    }

    const receipt = addDonation({
      projectId: project.id,
      amountPkr: numericAmount,
      paymentMethod,
      rawAccountNumber: digitsOnly,
      anonymous: hideName,
    });

    if (receipt) {
      navigate(`/thank-you/${receipt.receiptNumber}`, { replace: true });
    }
  }

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <DonateSteps activeStep={activeStep} />

      {fundingStatus.isClosed ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B7280]">
            <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{fundingStatus.shortReason}</span>
          </div>
          <Link to="/explore" className="btn-primary w-full">
            Explore
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-xl border border-[#E5E7EB] p-4 space-y-5"
        >
          {id ? (
            <p className="text-[14px] font-medium text-[#111827] truncate">
              {project.title.split(':')[0].trim()}
            </p>
          ) : (
            <div className="space-y-2">
              <label
                htmlFor="donate-project"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Project
              </label>
              <select
                id="donate-project"
                value={project.id}
                onChange={(event) => setSelectedProjectId(event.target.value)}
                className="field-input cursor-pointer"
              >
                {projects.map((item) => {
                  const itemStatus = getProjectFundingStatus(item);
                  return (
                    <option key={item.id} value={item.id}>
                      {item.title} {itemStatus.isClosed ? '(Funded)' : ''}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          <div className="space-y-3">
            <label
              htmlFor="donate-amount"
              className="block font-display text-[15px] font-semibold tracking-[-0.01em] text-[#111827]"
            >
              Amount (PKR)
            </label>

            <div
              role="group"
              aria-label="Preset donation amounts"
              className="grid grid-cols-2 gap-2"
            >
              {PRESET_AMOUNTS.map((preset) => {
                const selected = Number(amountInput.replace(/,/g, '')) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmountInput(String(preset));
                      clearFieldError('amount');
                    }}
                    aria-pressed={selected}
                    className={`min-h-[44px] px-3 py-2.5 rounded-[10px] border text-[14px] tabular-nums cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'btn-donate-chip-active'
                        : 'bg-white border-[#E5E7EB] text-[#111827] font-medium hover:border-[#6B7280] transition-colors'
                    }`}
                  >
                    Rs {preset.toLocaleString('en-PK')}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5">
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 text-[14px] font-medium text-[#6B7280]"
                >
                  Rs
                </span>
                <input
                  ref={amountRef}
                  id="donate-amount"
                  type="text"
                  inputMode="numeric"
                  value={amountInput}
                  onChange={(event) => {
                    setAmountInput(event.target.value);
                    clearFieldError('amount');
                  }}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'donate-amount-error' : undefined}
                  placeholder="1000"
                  className={`field-input pl-10 font-medium tabular-nums ${
                    errors.amount ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                  }`}
                />
              </div>
              {errors.amount && (
                <p
                  id="donate-amount-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.amount}</span>
                </p>
              )}
            </div>
          </div>

          <fieldset
            onFocus={() => setEngagedPaymentStep(true)}
            className="space-y-4 border-0 p-0 m-0 pt-4 border-t border-[#E5E7EB]"
          >
            <legend className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#111827] mb-2">
              Payment method
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {PAYMENT_METHODS.map((method) => {
                const selected = paymentMethod === method;
                const Icon = method === 'Card' ? CreditCard : Smartphone;
                return (
                  <label
                    key={method}
                    className={`flex flex-col items-center justify-center gap-1 min-h-[52px] px-2 py-2.5 rounded-[10px] border cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#0B6B4F] bg-[#F7F8FA] text-[#111827]'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={selected}
                      onChange={() => handleMethodChange(method)}
                      className="sr-only"
                    />
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    <span className="text-[12px] font-medium whitespace-nowrap">{method}</span>
                  </label>
                );
              })}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="donate-account"
                className="block text-[14px] font-medium text-[#111827]"
              >
                {accountLabel}
              </label>
              <input
                ref={accountRef}
                id="donate-account"
                type="text"
                inputMode="numeric"
                value={accountNumber}
                onFocus={() => setEngagedPaymentStep(true)}
                onChange={(event) => {
                  const formatted = isCard
                    ? formatCardDisplay(event.target.value)
                    : formatMobileDisplay(event.target.value);
                  setAccountNumber(formatted);
                  clearFieldError('accountNumber');
                }}
                aria-invalid={Boolean(errors.accountNumber)}
                aria-describedby={errors.accountNumber ? 'donate-account-error' : undefined}
                placeholder={accountPlaceholder}
                className={`field-input tabular-nums ${
                  errors.accountNumber ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                }`}
              />
              {errors.accountNumber && (
                <p
                  id="donate-account-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.accountNumber}</span>
                </p>
              )}
            </div>
          </fieldset>

          <label className="flex items-center gap-2.5 min-h-[44px] cursor-pointer">
            <input
              type="checkbox"
              checked={hideName}
              onChange={(event) => setHideName(event.target.checked)}
              className="h-4 w-4 rounded border-[#E5E7EB] accent-[#0B6B4F] shrink-0"
            />
            <span className="text-[14px] font-medium text-[#111827]">
              Hide my name
            </span>
          </label>

          <div className="space-y-2.5">
            <button
              type="submit"
              className="btn-donate w-full tabular-nums"
            >
              <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
              <span>
                {hasValidPreviewAmount
                  ? `Donate Rs ${Math.round(parsedAmount).toLocaleString('en-PK')}`
                  : 'Donate'}
              </span>
            </button>

            <p role="note" className="text-[12px] text-[#6B7280] text-center">
              Demo only — no real charge.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
