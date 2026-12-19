import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useHimmat } from '../context/HimmatContext';
import { Header } from './Header';
import { BottomTabBar } from './BottomTabBar';
import { ToastContainer } from './ToastContainer';
import { SplashScreen } from './SplashScreen';

const MAIN_TAB_PATHS = new Set(['/', '/home', '/explore', '/start', '/saved', '/profile', '/dashboard']);

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { user, isGuest } = useHimmat();

  const segments = pathname.split('/').filter(Boolean);
  const isWelcome = pathname === '/welcome' || (pathname === '/' && !user && !isGuest);
  const isAuthForm = pathname === '/login' || pathname === '/signup';
  const isProjectDetail = segments[0] === 'projects' && segments.length === 2;
  const isDonateFlow = pathname === '/donate' || (segments[0] === 'projects' && segments[2] === 'donate');
  const isThankYou = pathname.startsWith('/thank-you/');
  const isHelp = pathname === '/how-it-works';

  const hideTopBar = isWelcome;
  const hideBottomBar =
    isWelcome || isAuthForm || isProjectDetail || isDonateFlow || isThankYou || isHelp;
  const isTabRoot = MAIN_TAB_PATHS.has(pathname) && !isWelcome;

  return (
    <div className="h-[100dvh] w-full flex items-center justify-center bg-white sm:bg-[#EAECF0] sm:p-4 overflow-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Centered 390px phone frame on desktop; full screen edge-to-edge on phones */}
      <div className="relative flex flex-col w-full h-full sm:w-[390px] sm:h-[min(100dvh-32px,844px)] bg-white sm:rounded-[40px] sm:border-[8px] sm:border-[#111827] sm:shadow-[0_24px_64px_rgba(17,24,39,0.22)] overflow-hidden">
        {!hideTopBar && <Header />}

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#F7F8FA] focus:outline-none"
        >
          <div
            key={`${pathname}-${isWelcome ? 'welcome' : 'app'}`}
            className={isTabRoot ? 'screen-enter-tab min-h-full' : 'screen-enter-push min-h-full'}
          >
            {children}
          </div>
        </main>

        {!hideBottomBar && <BottomTabBar />}
        <ToastContainer hasBottomBar={!hideBottomBar || isProjectDetail} />
        <SplashScreen />
      </div>
    </div>
  );
}
