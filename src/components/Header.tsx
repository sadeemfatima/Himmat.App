import { Link, useLocation } from 'react-router-dom';
import { HelpCircle, LayoutDashboard, Star } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { BackButton } from './BackButton';

const MAIN_TAB_ROOTS = new Set(['/', '/home', '/explore', '/start', '/saved', '/profile']);

export function Header() {
  const { pathname } = useLocation();
  const { getProjectById, isSaved, toggleSaveProject, user } = useHimmat();

  const segments = pathname.split('/').filter(Boolean);
  const isHome = pathname === '/' || pathname === '/home';
  const isProjectDetail = segments[0] === 'projects' && segments.length === 2;
  const isProjectDonate = segments[0] === 'projects' && segments[2] === 'donate';
  const project =
    isProjectDetail || isProjectDonate ? getProjectById(segments[1]) : undefined;

  const isTabRoot = MAIN_TAB_ROOTS.has(pathname);
  const showBack = !isTabRoot;

  let title = 'Himmat';
  let backFallback = '/home';

  if (pathname === '/explore') {
    title = 'Explore';
  } else if (pathname === '/start') {
    title = 'Start Campaign';
  } else if (pathname === '/saved') {
    title = 'Saved';
  } else if (pathname === '/profile') {
    title = 'Profile';
  } else if (pathname === '/dashboard') {
    title = 'Dashboard';
    backFallback = '/profile';
  } else if (pathname === '/how-it-works') {
    title = 'Help';
    backFallback = '/home';
  } else if (pathname === '/login') {
    title = 'Log in';
    backFallback = '/welcome';
  } else if (pathname === '/signup') {
    title = 'Sign up';
    backFallback = '/welcome';
  } else if (pathname === '/donate') {
    title = 'Donate';
    backFallback = '/explore';
  } else if (isProjectDonate) {
    title = 'Donate';
    backFallback = project ? `/projects/${project.id}` : '/explore';
  } else if (isProjectDetail) {
    title = project ? project.title.split(':')[0].trim() : 'Project';
    backFallback = '/explore';
  } else if (pathname.startsWith('/thank-you/')) {
    title = 'Receipt';
    backFallback = '/explore';
  }

  const saved = project ? isSaved(project.id) : false;

  return (
    <header className="shrink-0 z-30 bg-white border-b border-[#E5E7EB] pt-safe">
      <div className="flex items-center justify-between gap-2 h-[56px] px-4">
        <div className="flex items-center gap-1 min-w-0 flex-1">
          {showBack && <BackButton fallbackTo={backFallback} />}

          {isHome ? (
            <Link
              to="/home"
              className="font-display text-[20px] font-semibold tracking-[-0.01em] text-[#A16207] hover:text-[#854D0E] whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px] transition-colors"
            >
              Himmat
            </Link>
          ) : (
            <h1 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-[#111827] truncate min-w-0">
              {title}
            </h1>
          )}
        </div>

        <div className="flex items-center shrink-0">
          {isHome && (
            <Link
              to="/how-it-works"
              aria-label="Help and FAQ"
              title="Help & FAQ"
              className="inline-flex items-center justify-center w-[44px] h-[44px] min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-[#111827] hover:bg-[#F7F8FA] transition-colors"
            >
              <HelpCircle size={20} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}

          {pathname === '/profile' && user && (
            <Link
              to="/dashboard"
              aria-label="Open Dashboard"
              title="Dashboard"
              className="inline-flex items-center justify-center w-[44px] h-[44px] min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-[#111827] hover:bg-[#F7F8FA] transition-colors"
            >
              <LayoutDashboard size={20} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}

          {isProjectDetail && project && (
            <button
              type="button"
              onClick={() => toggleSaveProject(project.id)}
              aria-pressed={saved}
              aria-label={
                saved
                  ? `Remove ${project.title} from saved`
                  : `Save ${project.title}`
              }
              className="inline-flex items-center justify-center w-[44px] h-[44px] min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
            >
              <Star
                size={20}
                strokeWidth={1.75}
                aria-hidden="true"
                className={saved ? 'fill-[#0B6B4F] text-[#0B6B4F]' : 'text-[#111827]'}
              />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
