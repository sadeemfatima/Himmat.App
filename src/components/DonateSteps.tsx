import { Check } from 'lucide-react';

export type DonateStepKey = 'amount' | 'payment' | 'done';

const STEPS: { key: DonateStepKey; label: string; number: number }[] = [
  { key: 'amount', label: 'Amount', number: 1 },
  { key: 'payment', label: 'Payment', number: 2 },
  { key: 'done', label: 'Done', number: 3 },
];

export function DonateSteps({ activeStep }: { activeStep: DonateStepKey }) {
  const activeIndex = STEPS.findIndex((step) => step.key === activeStep);

  return (
    <nav
      aria-label="Donation progress"
      className="bg-white rounded-xl border border-[#E5E7EB] px-4 py-3"
    >
      <ol className="flex items-center justify-between gap-2 list-none p-0 m-0">
        {STEPS.map((step, index) => {
          const isCompleted =
            index < activeIndex || (activeStep === 'done' && index === activeIndex);
          const isCurrent = index === activeIndex && activeStep !== 'done';

          return (
            <li
              key={step.key}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex-1 flex items-center gap-2 min-w-0"
            >
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-[12px] font-semibold shrink-0 tabular-nums transition-colors ${
                  isCompleted
                    ? 'bg-[#0B6B4F] text-white'
                    : isCurrent
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F7F8FA] border border-[#E5E7EB] text-[#6B7280]'
                }`}
              >
                {isCompleted ? (
                  <Check size={13} strokeWidth={2.25} aria-hidden="true" />
                ) : (
                  step.number
                )}
              </span>

              <span
                className={`text-[12px] whitespace-nowrap truncate ${
                  isCompleted || isCurrent
                    ? 'font-semibold text-[#111827]'
                    : 'font-normal text-[#6B7280]'
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
