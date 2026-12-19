import { CheckCircle2, Info, X } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';

export function ToastContainer({ hasBottomBar = true }: { hasBottomBar?: boolean }) {
  const { toasts, dismissToast } = useHimmat();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className={`pointer-events-none absolute left-4 right-4 z-50 flex flex-col gap-2 ${
        hasBottomBar ? 'bottom-[74px]' : 'bottom-4'
      }`}
    >
      {toasts.map((toast) => {
        const isSuccess = toast.tone === 'success';
        return (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="toast-enter pointer-events-auto flex items-center justify-between gap-2 bg-[#111827] text-white border border-[#1F2937] rounded-xl pl-4 pr-1 py-1.5 shadow-[0_6px_20px_rgba(17,24,39,0.2)]"
          >
            <div className="flex items-center gap-2 min-w-0">
              {isSuccess ? (
                <CheckCircle2
                  size={16}
                  strokeWidth={2}
                  className="text-white shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  size={16}
                  strokeWidth={2}
                  className="text-[#D1D5DB] shrink-0"
                  aria-hidden="true"
                />
              )}
              <p className="text-[12px] font-medium leading-[1.4] text-white text-left">
                {toast.text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#D1D5DB] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
