import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import HeroAiChatbot from './HeroAiChatbot.jsx';

export default function HeroSection({ user }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative overflow-hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-20 lg:pb-28">
      {/* Dynamic Background gradient glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[600px] rounded-full blur-[140px] opacity-25"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, #7c3aed 50%, transparent 70%)' }}
        />
        <div
          className="absolute top-24 right-0 h-96 w-96 rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, #818cf8 0%, #6366f1 50%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-10 left-10 h-72 w-72 rounded-full blur-[100px] opacity-15"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Copy & CTA (6 cols on lg) */}
        <div
          className={`lg:col-span-6 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium mb-7 shadow-sm"
            style={{
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.3)',
              color: '#a78bfa',
            }}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
            <span>Science-backed home strength &amp; conditioning</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] mb-6">
            Fytrova: Train Smarter.
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #818cf8, #a78bfa, #c4b5fd)' }}
            >
              Track Every Rep.
            </span>
            <br />
            Own Your Gains.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed mb-9 max-w-lg text-gray-400">
            Compute your BMI, unlock a personalised 3-, 4-, or 5-day home workout plan, and track
            every rep and second of real progress — completely free.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            {user ? (
              <Link to="/dashboard">
                <button
                  className="inline-flex items-center gap-2.5 rounded-2xl font-bold px-7 py-3.5 text-base text-white transition-all hover:scale-105 hover:shadow-2xl active:scale-95 cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                    boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                  }}
                >
                  Open Dashboard <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <button
                    className="inline-flex items-center gap-2.5 rounded-2xl font-bold px-7 py-3.5 text-base text-white transition-all hover:scale-105 hover:shadow-2xl active:scale-95 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                      boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                    }}
                  >
                    Start Free Account <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
                <Link to="/login">
                  <button
                    className="inline-flex items-center gap-2 rounded-2xl font-semibold px-7 py-3.5 text-base text-white/80 transition-all hover:text-white hover:bg-white/10 hover:scale-105 active:scale-95 cursor-pointer"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    Sign In
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-400">
            {['No credit card', 'No equipment required', 'Free forever'].map((item) => (
              <span key={item} className="flex items-center gap-2 font-medium">
                <span className="h-2 w-2 rounded-full bg-indigo-400 ring-4 ring-indigo-400/20" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: AI Coach Alex & Trainee Guidelines (6 cols on lg) */}
        <div
          className={`lg:col-span-6 relative w-full transition-all duration-1000 delay-200 ${
            mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
          }`}
        >
          <HeroAiChatbot />
        </div>
      </div>
    </section>
  );
}
