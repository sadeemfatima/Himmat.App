import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { SpotlightCard } from '../components/SpotlightCard';
import { ProjectCard } from '../components/ProjectCard';

export function HomePage() {
  const { projects } = useHimmat();
  const spotlightProject = projects.find((item) => item.isSpotlight) ?? projects[0];
  const popularProjects = projects
    .filter((item) => item.id !== spotlightProject?.id)
    .slice(0, 3);

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <h1 className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.01em] text-[#0B6B4F]">
        Small pledges. Bold futures.
      </h1>

      {spotlightProject && (
        <section aria-label="Spotlight" className="space-y-3">
          <h2 className="font-display text-[17px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111827]">
            Spotlight
          </h2>
          <SpotlightCard project={spotlightProject} />
        </section>
      )}

      <section aria-labelledby="popular-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="popular-heading"
            className="font-display text-[17px] leading-[1.25] font-semibold tracking-[-0.01em] text-[#111827]"
          >
            Popular now
          </h2>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1 min-h-[44px] px-1 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 whitespace-nowrap"
          >
            <span>See all</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {popularProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
