import { HashRouter, Route, Routes } from 'react-router-dom';
import { HimmatProvider, useHimmat } from './context/HimmatContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RouteMetaManager } from './components/RouteMetaManager';
import { WelcomePage } from './pages/WelcomePage';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { StartCampaignPage } from './pages/StartCampaignPage';
import { SavedPage } from './pages/SavedPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { ProfilePage } from './pages/ProfilePage';
import { DonatePage } from './pages/DonatePage';
import { ThankYouPage } from './pages/ThankYouPage';

function RootRoute() {
  const { user, isGuest } = useHimmat();
  if (!user && !isGuest) {
    return <WelcomePage />;
  }
  return <HomePage />;
}

export default function App() {
  return (
    <HimmatProvider>
      <HashRouter>
        <RouteMetaManager />
        <Layout>
          <Routes>
            <Route path="/" element={<RootRoute />} />
            <Route path="/welcome" element={<WelcomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route
              path="/donate"
              element={
                <ProtectedRoute pageLabel="Donate">
                  <DonatePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:id/donate"
              element={
                <ProtectedRoute pageLabel="Donate">
                  <DonatePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/thank-you/:receiptNumber"
              element={
                <ProtectedRoute pageLabel="Receipt">
                  <ThankYouPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/start"
              element={
                <ProtectedRoute pageLabel="Start a campaign">
                  <StartCampaignPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/saved"
              element={
                <ProtectedRoute pageLabel="Saved campaigns">
                  <SavedPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute pageLabel="Dashboard">
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute pageLabel="Profile">
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<RootRoute />} />
          </Routes>
        </Layout>
      </HashRouter>
    </HimmatProvider>
  );
}
