import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { formatPkr } from '../data/seedProjects';
import { DonateSteps } from '../components/DonateSteps';

function formatReceiptDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ThankYouPage() {
  const { receiptNumber } = useParams<{ receiptNumber: string }>();
  const { getDonationByReceipt, getProjectById } = useHimmat();

  const donation = receiptNumber ? getDonationByReceipt(receiptNumber) : undefined;
  const project = donation ? getProjectById(donation.projectId) : undefined;

  if (!donation) {
    return (
      <section className="px-4 py-10 text-left">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-4">
          <p className="text-[14px] text-[#6B7280]">Receipt not found.</p>
          <Link to="/explore" className="btn-primary w-full">
            Explore
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <DonateSteps activeStep="done" />

      <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#0B6B4F] shrink-0">
            <CheckCircle2 size={20} strokeWidth={2} aria-hidden="true" />
          </div>
          <h2 className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.01em] text-[#111827]">
            Thank you
          </h2>
        </div>

        <div className="rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] px-4 py-1">
          <dl className="divide-y divide-[#E5E7EB] m-0 text-[14px] tabular-nums">
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-[12px] text-[#6B7280] shrink-0">Project</dt>
              <dd className="font-medium text-[#111827] text-right line-clamp-1">
                {(project?.title ?? donation.projectTitle).split(':')[0].trim()}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-[12px] text-[#6B7280] shrink-0">Amount</dt>
              <dd className="font-semibold text-[#0B6B4F] text-right">
                {formatPkr(donation.amountPkr)}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-[12px] text-[#6B7280] shrink-0">Method</dt>
              <dd className="font-medium text-[#111827] text-right">
                {donation.paymentMethod} ({donation.maskedAccount})
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-[12px] text-[#6B7280] shrink-0">Date</dt>
              <dd className="font-medium text-[#111827] text-right">
                {formatReceiptDate(donation.createdAt)}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-[12px] text-[#6B7280] shrink-0">Receipt #</dt>
              <dd className="font-mono text-[12px] font-medium text-[#111827] text-right">
                {donation.receiptNumber}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Link to="/explore" className="btn-primary w-full">
            <span>Explore</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] underline underline-offset-4"
          >
            View dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
