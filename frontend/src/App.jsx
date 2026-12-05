import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';

const ProtectedRoute = lazy(() => import('./components/layout/ProtectedRoute.jsx'));
const AppShell = lazy(() => import('./components/layout/AppShell.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const ExercisesPage = lazy(() => import('./pages/ExercisesPage.jsx'));
const PlansPage = lazy(() => import('./pages/PlansPage.jsx'));
const PlanDetailPage = lazy(() => import('./pages/PlanDetailPage.jsx'));
const WorkoutLoggerPage = lazy(() => import('./pages/WorkoutLoggerPage.jsx'));
const WorkoutHistoryPage = lazy(() => import('./pages/WorkoutHistoryPage.jsx'));
const WorkoutDetailPage = lazy(() => import('./pages/WorkoutDetailPage.jsx'));
const ProgressPage = lazy(() => import('./pages/ProgressPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

const RouteFallback = <div className="min-h-screen bg-[#0B0F17]" />;

export default function App() {
  return (
    <Suspense fallback={RouteFallback}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute requireProfile={false}>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/plan" element={<Navigate to="/plans" replace />} />
            <Route path="/plans/:id" element={<PlanDetailPage />} />
            <Route path="/exercises" element={<ExercisesPage />} />
            <Route path="/logs" element={<WorkoutHistoryPage />} />
            <Route path="/history" element={<Navigate to="/logs" replace />} />
            <Route path="/logs/new" element={<WorkoutLoggerPage />} />
            <Route path="/log/new" element={<Navigate to="/logs/new" replace />} />
            <Route path="/logs/:id" element={<WorkoutDetailPage />} />
            <Route path="/logs/:id/edit" element={<WorkoutLoggerPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
