import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { ProjectCard } from '../components/ProjectCard';

export function SavedPage() {
  const { projects, savedIds } = useHimmat();
  const savedProjects = projects.filter((project) => savedIds.includes(project.id));

  return (
    <div className="px-4 py-6 text-left">
      {savedProjects.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-4">
          <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
            <Star size={18} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="text-[14px] text-[#6B7280]">No saved projects.</p>
          <Link to="/explore" className="btn-primary w-full">
            <span>Explore</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {savedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
