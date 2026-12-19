import { NavLink, useLocation } from 'react-router-dom';
import { Compass, Home, PlusSquare, Star, User } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';

export function BottomTabBar() {
  const { savedIds } = useHimmat();
  const { pathname } = useLocation();

  const tabs = [
    {
      to: '/home',
      label: 'Home',
      icon: Home,
      isActive: pathname === '/' || pathname === '/home',
    },
    {
      to: '/explore',
      label: 'Explore',
      icon: Compass,
      isActive: pathname === '/explore' || pathname.startsWith('/projects/'),
    },
    {
      to: '/start',
      label: 'Create',
      icon: PlusSquare,
      isActive: pathname === '/start',
    },
    {
      to: '/saved',
      label: savedIds.length > 0 ? `Saved (${savedIds.length})` : 'Saved',
      icon: Star,
      isActive: pathname === '/saved',
    },
    {
      to: '/profile',
      label: 'Profile',
      icon: User,
      isActive: pathname === '/profile' || pathname === '/dashboard',
    },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 z-30 bg-white border-t border-[#E5E7EB] pb-safe"
    >
      <div className="grid grid-cols-5 items-stretch px-1 pt-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className="flex flex-col items-center justify-center gap-1 min-h-[54px] px-0.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#0B6B4F] focus-visible:outline-offset-[-2px]"
            >
              <Icon
                size={21}
                strokeWidth={tab.isActive ? 2.25 : 1.75}
                aria-hidden="true"
                className={tab.isActive ? 'text-[#0B6B4F]' : 'text-[#6B7280]'}
              />
              <span
                className={`text-[11px] leading-none whitespace-nowrap truncate max-w-full tabular-nums ${
                  tab.isActive
                    ? 'font-semibold text-[#0B6B4F]'
                    : 'font-medium text-[#6B7280]'
                }`}
              >
                {tab.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
