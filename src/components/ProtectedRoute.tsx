import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useHimmat } from '../context/HimmatContext';
import { DonateAuthGate } from './DonateAuthGate';

interface ProtectedRouteProps {
  children: ReactNode;
  pageLabel: string;
}

export function ProtectedRoute({ children, pageLabel }: ProtectedRouteProps) {
  const { user, getProjectById } = useHimmat();
  const location = useLocation();

  if (!user) {
    const returnTo = `${location.pathname}${location.search}`;

    if (pageLabel === 'Donate') {
      const segments = location.pathname.split('/').filter(Boolean);
      const projectId = segments[0] === 'projects' && segments[2] === 'donate' ? segments[1] : undefined;
      const project = projectId ? getProjectById(projectId) : undefined;
      return <DonateAuthGate returnTo={returnTo} projectTitle={project?.title} />;
    }

    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: returnTo,
          reason: pageLabel,
        }}
      />
    );
  }

  return <>{children}</>;
}
