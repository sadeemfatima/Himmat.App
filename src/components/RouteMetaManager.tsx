import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useHimmat } from '../context/HimmatContext';

export function RouteMetaManager() {
  const { pathname } = useLocation();
  const { getProjectById } = useHimmat();
  const isFirstRender = useRef(true);

  useEffect(() => {
    let title = 'Himmat — Student project crowdfunding in Pakistan';

    if (pathname === '/welcome') {
      title = 'Welcome — Himmat';
    } else if (pathname === '/home') {
      title = 'Home — Himmat';
    } else if (pathname === '/explore') {
      title = 'Explore — Himmat';
    } else if (pathname === '/how-it-works') {
      title = 'Help & FAQ — Himmat';
    } else if (pathname === '/start') {
      title = 'Start a Campaign — Himmat';
    } else if (pathname === '/saved') {
      title = 'Saved — Himmat';
    } else if (pathname === '/dashboard') {
      title = 'Dashboard — Himmat';
    } else if (pathname === '/profile') {
      title = 'Profile — Himmat';
    } else if (pathname === '/login') {
      title = 'Log In — Himmat';
    } else if (pathname === '/signup') {
      title = 'Sign Up — Himmat';
    } else if (pathname === '/donate') {
      title = 'Donate — Himmat';
    } else if (pathname.startsWith('/projects/')) {
      const segments = pathname.split('/').filter(Boolean);
      const projectId = segments[1];
      const project = projectId ? getProjectById(projectId) : undefined;
      if (segments[2] === 'donate') {
        title = project
          ? `Donate to ${project.title.split(':')[0]} — Himmat`
          : 'Donate — Himmat';
      } else {
        title = project ? `${project.title} — Himmat` : 'Project Details — Himmat';
      }
    } else if (pathname.startsWith('/thank-you/')) {
      const receipt = pathname.split('/')[2];
      title = receipt
        ? `Receipt ${receipt} — Himmat`
        : 'Thank You — Himmat';
    }

    document.title = title;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: 'auto' });
      mainEl.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, getProjectById]);

  return null;
}
