import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FolderKanban,
  Heart,
  Plus,
  Receipt,
} from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import { ProgressBar } from '../components/ProgressBar';

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

interface PublishState {
  publishedTitle?: string;
  publishedId?: string;
}

export function DashboardPage() {
  const { userCampaigns, userDonations } = useHimmat();
  const location = useLocation();
  const publishState = (location.state as PublishState | null) ?? null;

  const totalDonated = userDonations.reduce((sum, item) => sum + item.amountPkr, 0);

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      {publishState?.publishedTitle && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#E5E7EB] px-4 py-3"
        >
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 size={16} strokeWidth={2} className="text-[#0B6B4F] shrink-0" aria-hidden="true" />
            <p className="text-[12px] font-medium text-[#111827] truncate">
              {publishState.publishedTitle}
            </p>
          </div>
          {publishState.publishedId && (
            <Link
              to={`/projects/${publishState.publishedId}`}
              className="inline-flex items-center gap-1 min-h-[44px] text-[12px] font-medium text-[#0B6B4F] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View</span>
              <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}

      <div
        aria-label="Summary stats"
        className="grid grid-cols-3 bg-white border border-[#E5E7EB] rounded-xl divide-x divide-[#E5E7EB] py-4 text-center tabular-nums"
      >
        <div className="px-2 space-y-1 flex flex-col items-center">
          <FolderKanban size={15} strokeWidth={1.75} className="text-[#0B6B4F]" aria-hidden="true" />
          <p className="font-display text-[15px] font-semibold text-[#111827]">
            {userCampaigns.length}
          </p>
          <p className="text-[12px] text-[#6B7280]">Campaigns</p>
        </div>
        <div className="px-2 space-y-1 flex flex-col items-center">
          <Heart size={15} strokeWidth={1.75} className="text-[#0B6B4F]" aria-hidden="true" />
          <p className="font-display text-[15px] font-semibold text-[#111827] truncate max-w-full">
            {formatPkr(totalDonated)}
          </p>
          <p className="text-[12px] text-[#6B7280]">Donated</p>
        </div>
        <div className="px-2 space-y-1 flex flex-col items-center">
          <Receipt size={15} strokeWidth={1.75} className="text-[#0B6B4F]" aria-hidden="true" />
          <p className="font-display text-[15px] font-semibold text-[#111827]">
            {userDonations.length}
          </p>
          <p className="text-[12px] text-[#6B7280]">Receipts</p>
        </div>
      </div>

      <Link to="/start" className="btn-primary w-full">
        <Plus size={16} strokeWidth={2} aria-hidden="true" />
        <span>Start campaign</span>
      </Link>

      <section className="space-y-3">
        <h2 className="font-display text-[17px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111827]">
          Campaigns
        </h2>

        {userCampaigns.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
            <p className="text-[14px] text-[#6B7280]">No campaigns yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {userCampaigns.map((campaign) => {
              const percent = getFundingPercent(campaign.raisedPkr, campaign.goalPkr);
              const status = getProjectFundingStatus(campaign);
              return (
                <Link
                  key={campaign.id}
                  to={`/projects/${campaign.id}`}
                  className="bg-white rounded-xl border border-[#E5E7EB] p-4 space-y-2.5 hover:bg-[#F7F8FA] transition-colors block"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] text-[#111827] line-clamp-1">
                      {campaign.title}
                    </h3>
                    <ChevronRight size={16} strokeWidth={1.75} className="text-[#9CA3AF] shrink-0" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5 tabular-nums">
                    <ProgressBar
                      label={`Funding progress for ${campaign.title}`}
                      percent={percent}
                    />
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#0B6B4F]">{percent}%</span>
                      <span className="text-[#6B7280]">
                        {status.isClosed ? status.shortReason : `${campaign.daysLeft} days left`}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[17px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111827]">
          Receipts
        </h2>

        {userDonations.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 space-y-2">
            <p className="text-[14px] text-[#6B7280]">No donations yet.</p>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 min-h-[44px] text-[14px] font-medium text-[#0B6B4F] underline underline-offset-4"
            >
              <span>Explore</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <ul className="bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden list-none p-0 m-0">
            {userDonations.map((donation) => (
              <li key={donation.id}>
                <Link
                  to={`/thank-you/${donation.receiptNumber}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 min-h-[56px] hover:bg-[#F7F8FA] transition-colors"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-[14px] font-medium text-[#111827] line-clamp-1">
                      {donation.projectTitle.split(':')[0].trim()}
                    </p>
                    <p className="text-[12px] text-[#6B7280] tabular-nums line-clamp-1">
                      {formatShortDate(donation.createdAt)} · {donation.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[14px] font-semibold text-[#0B6B4F] tabular-nums">
                      {formatPkr(donation.amountPkr)}
                    </span>
                    <ChevronRight size={16} strokeWidth={1.75} className="text-[#9CA3AF]" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
