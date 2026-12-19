import { Link } from 'react-router-dom';
import { CheckCircle2, Heart } from 'lucide-react';
import { getFundingPercent, getProjectFundingStatus } from '../data/seedProjects';
import type { Project } from '../types/himmat';
import { ProjectImage } from './ProjectImage';
import { ProgressBar } from './ProgressBar';

export function ProjectCard({ project }: { project: Project }) {
  const percent = getFundingPercent(project.raisedPkr, project.goalPkr);
  const status = getProjectFundingStatus(project);

  return (
    <article className="w-full bg-white rounded-xl border border-[#E5E7EB] overflow-hidden flex flex-col text-left">
      <Link to={`/projects/${project.id}`} className="block overflow-hidden bg-[#F7F8FA]">
        <ProjectImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          coverColor={project.coverColor}
          category={project.category}
        />
      </Link>

      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="font-display text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] text-[#111827] line-clamp-2">
            <Link
              to={`/projects/${project.id}`}
              className="hover:text-[#0B6B4F] transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-[12px] leading-[1.4] text-[#6B7280] line-clamp-1">
            {project.creator}
          </p>
        </div>

        <div className="space-y-1.5 tabular-nums">
          <ProgressBar
            label={`Funding progress for ${project.title}`}
            percent={percent}
          />
          <div className="flex items-center justify-between gap-2 text-[12px] leading-[1.4]">
            <span className="font-semibold text-[#0B6B4F]">{percent}%</span>
            <span className="text-[#6B7280]">
              {status.isClosed ? status.shortReason : `${project.daysLeft} days left`}
            </span>
          </div>
        </div>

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
    </article>
  );
}
