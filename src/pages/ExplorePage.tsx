import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, getFundingPercent } from '../data/seedProjects';
import type { ProjectCategory } from '../types/himmat';
import { useHimmat } from '../context/HimmatContext';
import { ProjectCard } from '../components/ProjectCard';

type SortOption = 'most-funded' | 'ending-soon' | 'largest-goal';

export function ExplorePage() {
  const { projects } = useHimmat();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('most-funded');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = projects.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;

      const searchable = [
        project.title,
        project.creator,
        project.teamName,
        project.university,
        project.city,
        project.category,
        project.tagline,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'most-funded') {
        const pctDiff =
          getFundingPercent(b.raisedPkr, b.goalPkr) -
          getFundingPercent(a.raisedPkr, a.goalPkr);
        if (pctDiff !== 0) return pctDiff;
        return b.raisedPkr - a.raisedPkr;
      }
      if (sortBy === 'ending-soon') {
        return a.daysLeft - b.daysLeft;
      }
      return b.goalPkr - a.goalPkr;
    });
  }, [projects, searchQuery, selectedCategory, sortBy]);

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('most-funded');
  }

  return (
    <div className="pb-6">
      <section className="bg-white border-b border-[#E5E7EB] px-4 py-4 space-y-3 text-left">
        <div className="relative flex items-center">
          <Search
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="absolute left-3.5 text-[#6B7280] pointer-events-none"
          />
          <label htmlFor="explore-search" className="sr-only">
            Search projects
          </label>
          <input
            id="explore-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects"
            className="field-input pl-10 pr-12"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#0B6B4F] border-[#0B6B4F] text-white'
                : 'bg-white border-[#E5E7EB] text-[#111827] hover:border-[#6B7280]'
            }`}
          >
            All
          </button>
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(active ? 'All' : category)}
                aria-pressed={active}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B6B4F] border-[#0B6B4F] text-white'
                    : 'bg-white border-[#E5E7EB] text-[#111827] hover:border-[#6B7280]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3">
          <p aria-live="polite" className="text-[12px] text-[#6B7280] tabular-nums">
            <span className="font-semibold text-[#111827]">{filteredProjects.length}</span>{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>

          <div className="flex items-center gap-2">
            <label htmlFor="explore-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="explore-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="min-h-[44px] px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-[14px] text-[#111827] cursor-pointer"
            >
              <option value="most-funded">Most funded</option>
              <option value="ending-soon">Ending soon</option>
              <option value="largest-goal">Largest goal</option>
            </select>
          </div>
        </div>
      </section>

      <section className="px-4 pt-5 space-y-4">
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 space-y-4 text-left">
            <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] flex items-center justify-center text-[#111827]">
              <Search size={18} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="text-[14px] text-[#6B7280]">No projects found.</p>
            <button type="button" onClick={clearFilters} className="btn-primary w-full">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
