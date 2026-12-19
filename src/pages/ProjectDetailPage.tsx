import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Heart } from 'lucide-react';
import {
  formatPkr,
  getFundingPercent,
  getProjectFundingStatus,
} from '../data/seedProjects';
import { useHimmat } from '../context/HimmatContext';
import { ProjectImage } from '../components/ProjectImage';
import { ProgressBar } from '../components/ProgressBar';

type OpenSection = 'story' | 'updates' | 'how-to-donate' | null;

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getProjectById } = useHimmat();
  const [openSection, setOpenSection] = useState<OpenSection>(null);

  const project = id ? getProjectById(id) : undefined;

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

  const percent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const status = getProjectFundingStatus(project);

  function toggleSection(section: Exclude<OpenSection, null>) {
    setOpenSection((prev) => (prev === section ? null : section));
  }

  return (
    <div className="flex flex-col min-h-full">
      <div className="flex-1 pb-6 space-y-5">
        <div className="bg-[#F7F8FA]">
          <ProjectImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            coverColor={project.coverColor}
            category={project.category}
          />
        </div>

        <div className="px-4 space-y-5">
          <section className="bg-white rounded-xl border border-[#E5E7EB] p-4 space-y-4 text-left">
            <h2 className="font-display text-[20px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111827]">
              {project.title}
            </h2>

            <div className="space-y-2 tabular-nums">
              <ProgressBar
                label={`Funding progress for ${project.title}`}
                percent={percent}
                heightClass="h-2"
              />
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-[18px] font-semibold tracking-[-0.01em] text-[#111827]">
                  {formatPkr(project.raisedPkr)}
                </p>
                <span className="text-[12px] font-semibold text-[#0B6B4F]">
                  {percent}%
                </span>
              </div>
              <p className="text-[12px] text-[#6B7280]">
                {status.isClosed ? status.shortReason : `${project.daysLeft} days left`}
              </p>
            </div>
          </section>

          <div className="bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden text-left">
            <div>
              <h3>
                <button
                  id="section-story-btn"
                  type="button"
                  onClick={() => toggleSection('story')}
                  aria-expanded={openSection === 'story'}
                  aria-controls="section-story-panel"
                  className="w-full flex items-center justify-between gap-4 min-h-[48px] px-4 py-3 text-left font-display text-[15px] font-semibold tracking-[-0.01em] text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  <span>Story</span>
                  <ChevronDown
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      openSection === 'story' ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h3>
              {openSection === 'story' && (
                <div
                  id="section-story-panel"
                  role="region"
                  aria-labelledby="section-story-btn"
                  className="px-4 pb-4 pt-3 space-y-2 border-t border-[#E5E7EB]"
                >
                  {project.story.slice(0, 3).map((paragraph, index) => (
                    <p key={index} className="text-[14px] leading-[1.5] text-[#111827]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3>
                <button
                  id="section-updates-btn"
                  type="button"
                  onClick={() => toggleSection('updates')}
                  aria-expanded={openSection === 'updates'}
                  aria-controls="section-updates-panel"
                  className="w-full flex items-center justify-between gap-4 min-h-[48px] px-4 py-3 text-left font-display text-[15px] font-semibold tracking-[-0.01em] text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer tabular-nums"
                >
                  <span>Updates ({project.updates.length})</span>
                  <ChevronDown
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      openSection === 'updates' ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h3>
              {openSection === 'updates' && (
                <div
                  id="section-updates-panel"
                  role="region"
                  aria-labelledby="section-updates-btn"
                  className="px-4 pb-4 pt-3 space-y-3 border-t border-[#E5E7EB]"
                >
                  {project.updates.length === 0 ? (
                    <p className="text-[14px] text-[#6B7280]">No updates yet.</p>
                  ) : (
                    project.updates.slice(0, 3).map((update, idx) => (
                      <article
                        key={update.id}
                        className={`space-y-0.5 ${
                          idx > 0 ? 'pt-3 border-t border-[#E5E7EB]' : ''
                        }`}
                      >
                        <p className="text-[12px] text-[#6B7280] tabular-nums">
                          {update.date}
                        </p>
                        <p className="text-[14px] font-medium text-[#111827]">
                          {update.title}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>

            <div>
              <h3>
                <button
                  id="section-howto-btn"
                  type="button"
                  onClick={() => toggleSection('how-to-donate')}
                  aria-expanded={openSection === 'how-to-donate'}
                  aria-controls="section-howto-panel"
                  className="w-full flex items-center justify-between gap-4 min-h-[48px] px-4 py-3 text-left font-display text-[15px] font-semibold tracking-[-0.01em] text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  <span>How to donate</span>
                  <ChevronDown
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      openSection === 'how-to-donate' ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h3>
              {openSection === 'how-to-donate' && (
                <div
                  id="section-howto-panel"
                  role="region"
                  aria-labelledby="section-howto-btn"
                  className="px-4 pb-4 pt-3 space-y-1.5 border-t border-[#E5E7EB] text-[14px] leading-[1.5] text-[#111827]"
                >
                  <p>1. Pick an amount.</p>
                  <p>2. Choose JazzCash, Easypaisa, or card.</p>
                  <p>3. Get your demo receipt.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Coral Donate Bar */}
      <div
        aria-label="Donate action bar"
        className="sticky bottom-0 z-20 bg-white border-t border-[#E5E7EB] px-4 py-3 pb-safe"
      >
        {status.isClosed ? (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-[10px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280] text-[14px] font-medium whitespace-nowrap cursor-not-allowed"
          >
            <CheckCircle2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Funded</span>
          </button>
        ) : (
          <Link
            to={`/projects/${project.id}/donate`}
            className="btn-donate w-full whitespace-nowrap"
          >
            <Heart size={16} strokeWidth={2.25} aria-hidden="true" className="shrink-0" />
            <span>Donate</span>
          </Link>
        )}
      </div>
    </div>
  );
}
