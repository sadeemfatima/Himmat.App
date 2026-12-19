import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

interface DonateAuthGateProps {
  returnTo: string;
  projectTitle?: string;
}

export function DonateAuthGate({ returnTo }: DonateAuthGateProps) {
  const redirectState = {
    from: returnTo,
    reason: 'Donate',
  };

  return (
    <section className="px-4 py-10">
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-5 text-left">
        <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
          <Lock size={18} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <h2 className="font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.01em] text-[#111827]">
            Log in
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#6B7280]">
            Sign in to donate.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Link to="/login" state={redirectState} className="btn-primary w-full">
            Log in
          </Link>
          <Link
            to="/signup"
            state={redirectState}
            className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4"
          >
            Sign up
          </Link>
        </div>
      </div>
    </section>
  );
}
