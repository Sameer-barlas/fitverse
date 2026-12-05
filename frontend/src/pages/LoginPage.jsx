import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth.js';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';
import PasswordInput from '../components/ui/PasswordInput.jsx';
import Button from '../components/ui/Button.jsx';
import ErrorBanner from '../components/ui/ErrorBanner.jsx';
import GoogleSignInButton from '../components/auth/GoogleSignInButton.jsx';

export default function LoginPage() {
  const { user, profile, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [bannerError, setBannerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={profile ? '/dashboard' : '/onboarding'} replace />;
  }

  const handleGoogleCredential = async (credential) => {
    setFieldErrors({});
    setBannerError('');
    setSubmitting(true);
    try {
      const data = await loginWithGoogle(credential);
      toast.success('Welcome back!');
      navigate(data?.profile ? '/dashboard' : '/onboarding', { replace: true });
    } catch (err) {
      setBannerError(err.message || 'Google sign-in failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setBannerError('');
    setSubmitting(true);

    try {
      const data = await login({ email, password });
      toast.success('Welcome back!');
      navigate(data?.profile ? '/dashboard' : '/onboarding', { replace: true });
    } catch (err) {
      if (err.details) {
        setFieldErrors(err.details);
      } else {
        setBannerError(err.message || 'Invalid email or password');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0d14 0%, #0d1117 35%, #111827 65%, #0a0e1a 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[#6366F1]/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#10B981]/8 blur-3xl" />

      <div className="w-full max-w-md relative z-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-lg shadow-[#10B981]/30">
              <Dumbbell className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-[#F9FAFB]">Fytrova</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#F9FAFB]">Welcome back</h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Sign in to continue tracking your workouts
          </p>
        </div>

        <div className="rounded-2xl border border-white/8 bg-[#111827]/80 backdrop-blur-md p-6 shadow-xl shadow-black/40">
          {bannerError && (
            <div className="mb-4">
              <ErrorBanner message={bannerError} />
            </div>
          )}

          <GoogleSignInButton
            onCredential={handleGoogleCredential}
            onError={setBannerError}
            disabled={submitting}
          />

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              id="login-email"
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldErrors.email}
              required
            />

            <PasswordInput
              id="login-password"
              label="Password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full mt-2"
            >
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#9CA3AF]">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-[#10B981] hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
