import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Dumbbell,
  Flame,
  Heart,
  Trophy,
  Zap,
  Timer,
  Check,
  Sparkles,
  Activity,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import HeroAiChatbot from './HeroAiChatbot.jsx';

const WORKOUT_PREVIEWS = [
  {
    id: 'strength',
    title: 'Upper Body Hypertrophy',
    category: 'Strength & Conditioning',
    badge: 'Dumbbells & Bodyweight',
    image: '/images/athlete-dark5.jpg',
    currentExercise: 'Incline Dumbbell Press',
    activeSet: 'Set 3 of 4 · 12 Reps @ 24 kg',
    muscles: 'Chest, Delts & Triceps',
    stats: {
      bpm: '144',
      bpmZone: 'Cardio Burn',
      calories: '490',
      time: '38:15',
      streak: '5 Days',
      pr: '+5 kg Bench PR',
      progress: 75,
      volume: '3,840 kg',
    },
    exercisesList: [
      { name: 'Incline Dumbbell Press', sets: '4 × 12', done: true },
      { name: 'Bent-Over Dumbbell Row', sets: '3 × 10', done: true },
      { name: 'Overhead Shoulder Press', sets: '3 × 10', active: true },
      { name: 'Tricep Bench Dips', sets: '3 × 15', done: false },
    ],
    accentColor: '#818cf8',
    glowColor: 'rgba(99,102,241,0.35)',
  },
  {
    id: 'calisthenics',
    title: 'Bodyweight Mastery',
    category: 'Home Calisthenics',
    badge: 'Zero Equipment Needed',
    image: '/images/athlete-dark3.jpg',
    currentExercise: 'Wide-Grip Strict Pull-Up',
    activeSet: 'Set 4 of 4 · 10 Reps',
    muscles: 'Lats, Upper Back & Core',
    stats: {
      bpm: '136',
      bpmZone: 'Target Zone',
      calories: '425',
      time: '31:40',
      streak: '8 Days',
      pr: '+3 Reps Strict Pull',
      progress: 90,
      volume: '142 Reps',
    },
    exercisesList: [
      { name: 'Wide-Grip Pull-Up', sets: '4 × 10', done: true },
      { name: 'Diamond Push-Up', sets: '3 × 15', done: true },
      { name: 'Hanging Knee Raise', sets: '3 × 12', done: true },
      { name: 'Bodyweight Dips', sets: '3 × 15', active: true },
    ],
    accentColor: '#a78bfa',
    glowColor: 'rgba(167,139,250,0.35)',
  },
  {
    id: 'hiit',
    title: 'Full Body Conditioning',
    category: 'HIIT & Fat Burn',
    badge: 'Metabolic Conditioning',
    image: '/images/athlete-dark1.jpg',
    currentExercise: 'Barbell Push Press & Squat',
    activeSet: 'Round 4 of 5 · 45s High Work',
    muscles: 'Full Body & Core Engine',
    stats: {
      bpm: '168',
      bpmZone: 'Peak Intensity',
      calories: '615',
      time: '29:50',
      streak: '12 Days',
      pr: 'Sub-30m Session',
      progress: 80,
      volume: '4,120 kg',
    },
    exercisesList: [
      { name: 'Barbell Push Press', sets: '45s Work', done: true },
      { name: 'Jump Squats', sets: '45s Work', done: true },
      { name: 'Mountain Climbers', sets: '45s Work', active: true },
      { name: 'Burpee Broad Jumps', sets: '45s Work', done: false },
    ],
    accentColor: '#fb923c',
    glowColor: 'rgba(251,146,60,0.35)',
  },
];

export default function HeroSection({ user }) {
  const [mounted, setMounted] = useState(false);
  const [heroMode, setHeroMode] = useState('coach'); // 'coach' | 'tracker'
  const [activeTab, setActiveTab] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto rotate workouts smoothly unless user pauses by clicking
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % WORKOUT_PREVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const activeWorkout = WORKOUT_PREVIEWS[activeTab];

  return (
    <section className="relative overflow-hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-28 lg:pt-24 lg:pb-32">
      {/* Dynamic Background gradient glows */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[600px] rounded-full blur-[140px] opacity-25"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, #7c3aed 50%, transparent 70%)' }}
        />
        <div
          className="absolute top-24 right-0 h-96 w-96 rounded-full blur-[120px] opacity-20"
          style={{ background: activeWorkout.glowColor }}
        />
        <div
          className="absolute bottom-10 left-10 h-72 w-72 rounded-full blur-[100px] opacity-15"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Copy & CTA (5 cols on lg) */}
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
            Train Smarter.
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

        {/* Right Column: High-Energy Fitness Visual Showcase (6 cols on lg) */}
        <div
          className={`lg:col-span-6 relative w-full transition-all duration-1000 delay-200 ${
            mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
          }`}
        >
          {/* Ambient Glow behind the whole right panel */}
          <div
            className="absolute -inset-4 rounded-3xl opacity-60 blur-3xl transition-colors duration-700 pointer-events-none -z-10"
            style={{
              background: `radial-gradient(circle, ${activeWorkout.accentColor}35 0%, rgba(124,58,237,0.15) 50%, transparent 80%)`,
            }}
          />

          {/* Mode Switcher Tabs */}
          <div className="flex items-center justify-between gap-2 mb-4 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setHeroMode('coach')}
                className={`px-3.5 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                  heroMode === 'coach'
                    ? 'text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                style={
                  heroMode === 'coach'
                    ? {
                        background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                        boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
                      }
                    : {}
                }
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                <span>Coach Maya AI</span>
              </button>

              <button
                type="button"
                onClick={() => setHeroMode('tracker')}
                className={`px-3.5 sm:px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                  heroMode === 'tracker'
                    ? 'text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                style={
                  heroMode === 'tracker'
                    ? {
                        background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                        boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
                      }
                    : {}
                }
              >
                <Activity className="h-3.5 w-3.5" />
                <span>Live Workout Demo</span>
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 pr-2 text-[11px] text-gray-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium text-emerald-400/90">
                {heroMode === 'coach' ? 'Smart RAG Active' : 'Live Routine Demo'}
              </span>
            </div>
          </div>

          {/* Conditional View: AI Chatbot vs Live Workout Tracker */}
          {heroMode === 'coach' ? (
            <HeroAiChatbot />
          ) : (
            <>
              {/* Secondary workout category switcher */}
              <div className="flex items-center gap-1.5 mb-3 p-1 rounded-xl bg-white/[0.03] border border-white/5 overflow-x-auto">
                {WORKOUT_PREVIEWS.map((w, idx) => {
                  const isSelected = activeTab === idx;
                  return (
                    <button
                      key={w.id}
                      onClick={() => {
                        setActiveTab(idx);
                        setIsAutoPlaying(false);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                        isSelected
                          ? 'bg-indigo-600/30 text-white border border-indigo-500/40'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {idx === 0 && <Dumbbell className="h-3 w-3" />}
                      {idx === 1 && <Zap className="h-3 w-3" />}
                      {idx === 2 && <Flame className="h-3 w-3" />}
                      <span className="capitalize">{w.id}</span>
                    </button>
                  );
                })}
              </div>

              {/* Main Fitness Showcase Card */}
              <div
                className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500"
                style={{
                  background: 'linear-gradient(160deg, rgba(20,24,52,0.95) 0%, rgba(10,13,32,0.98) 100%)',
                  border: '1px solid rgba(99,102,241,0.25)',
                  boxShadow: '0 30px 70px -15px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
                }}
              >
                {/* Top Gloss Highlights */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.8), transparent)',
                  }}
                />

                {/* Visual Athlete Window with Overlays */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-black/40">
                  <img
                    src={activeWorkout.image}
                    alt={activeWorkout.title}
                    className="w-full h-full object-cover object-center filter contrast-110 brightness-95 transition-all duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Scrim to blend into the card stats smoothly */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,8,20,0.3) 0%, rgba(10,13,32,0.1) 40%, rgba(10,13,32,0.95) 90%, rgba(10,13,32,1) 100%)',
                    }}
                  />

                  {/* Top Left Floating Tag: Session In Progress */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-black/60 backdrop-blur-md border border-white/15 shadow-lg">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span>ACTIVE SESSION</span>
                    </div>
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-medium text-indigo-200 bg-indigo-950/60 border border-indigo-500/30 backdrop-blur-md">
                      {activeWorkout.badge}
                    </span>
                  </div>

                  {/* Top Right Floating Tag: Heart Rate & ECG */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-black/65 backdrop-blur-md border border-rose-500/30 shadow-lg">
                    <div className="relative flex items-center justify-center">
                      <Heart className="h-4 w-4 text-rose-500 animate-pulse fill-rose-500" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black text-white leading-none font-mono-num">
                        {activeWorkout.stats.bpm} <span className="text-[10px] font-normal text-rose-300">BPM</span>
                      </div>
                      <div className="text-[9px] text-rose-200/70 leading-none mt-0.5">
                        {activeWorkout.stats.bpmZone}
                      </div>
                    </div>
                    {/* Neon mini ECG wave */}
                    <svg className="w-9 h-3.5 text-rose-400 ml-1 stroke-current fill-none" viewBox="0 0 40 16">
                      <path
                        d="M0 8 L10 8 L13 2 L16 14 L20 4 L23 10 L26 8 L40 8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Lower Overlay over the image: Exercise Info */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-indigo-300">
                        {activeWorkout.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-md">
                        {activeWorkout.title}
                      </h3>
                      <p className="text-xs text-gray-300 mt-0.5 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        Target: {activeWorkout.muscles}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-gray-400">Total Volume</div>
                      <div className="text-sm font-extrabold text-indigo-300 font-mono-num">
                        {activeWorkout.stats.volume}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Section: Tracker Metrics & Workout Checklist */}
                <div className="p-4 sm:p-6 pt-3 space-y-4">
                  {/* Progress Bar with current exercise banner */}
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/8">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                          IN PROGRESS
                        </span>
                        <span className="font-semibold text-white truncate max-w-[170px] sm:max-w-xs">
                          {activeWorkout.currentExercise}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-indigo-400">
                        {activeWorkout.stats.progress}%
                      </span>
                    </div>

                    {/* Progress track */}
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden p-[1px]">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${activeWorkout.stats.progress}%`,
                          background: 'linear-gradient(90deg, #6366f1, #a78bfa, #ec4899)',
                          boxShadow: '0 0 12px rgba(129,140,248,0.5)',
                        }}
                      />
                    </div>
                    <div className="flex justify-between items-center mt-1.5 text-[11px] text-gray-400">
                      <span>{activeWorkout.activeSet}</span>
                      <span>1 set remaining</span>
                    </div>
                  </div>

                  {/* 4 Key Vital Metric Cards */}
                  <div className="grid grid-cols-4 gap-2">
                    <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                      <div className="flex justify-center mb-1 text-orange-400">
                        <Flame className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white font-mono-num">
                        {activeWorkout.stats.calories}
                      </div>
                      <div className="text-[10px] text-gray-400">kcal</div>
                    </div>

                    <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                      <div className="flex justify-center mb-1 text-cyan-400">
                        <Timer className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white font-mono-num">
                        {activeWorkout.stats.time}
                      </div>
                      <div className="text-[10px] text-gray-400">Duration</div>
                    </div>

                    <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                      <div className="flex justify-center mb-1 text-emerald-400">
                        <Zap className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white font-mono-num">
                        {activeWorkout.stats.streak}
                      </div>
                      <div className="text-[10px] text-gray-400">Streak</div>
                    </div>

                    <div className="p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                      <div className="flex justify-center mb-1 text-amber-400">
                        <Trophy className="h-3.5 w-3.5" />
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white truncate px-0.5">
                        PR
                      </div>
                      <div className="text-[10px] text-amber-300 font-semibold truncate">
                        Record
                      </div>
                    </div>
                  </div>

                  {/* Mini Exercise Routine List */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between items-center text-[11px] font-medium text-gray-400 px-1">
                      <span>Exercise Routine</span>
                      <span>Sets / Target</span>
                    </div>
                    {activeWorkout.exercisesList.map((ex) => (
                      <div
                        key={ex.name}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                          ex.active
                            ? 'bg-indigo-500/15 border border-indigo-500/30 text-white'
                            : 'bg-white/[0.02] border border-white/5 text-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`h-4 w-4 rounded-full flex items-center justify-center shrink-0 ${
                              ex.done
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                : ex.active
                                ? 'bg-indigo-500 text-white'
                                : 'border border-gray-600'
                            }`}
                          >
                            {ex.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                            {ex.active && <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />}
                          </div>
                          <span className="font-medium truncate">{ex.name}</span>
                        </div>
                        <span className="text-[11px] text-gray-400 shrink-0 font-mono">{ex.sets}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating High-Tech Widget 1: Personal Record (Framing left edge) */}
              <div
                className="absolute top-28 -left-3 sm:-left-7 z-20 hidden md:flex items-center gap-3 px-3.5 py-2.5 rounded-2xl shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105"
                style={{
                  background: 'rgba(10,13,32,0.92)',
                  border: '1px solid rgba(251,191,36,0.35)',
                  boxShadow: '0 16px 36px rgba(0,0,0,0.6), 0 0 20px rgba(251,191,36,0.18)',
                }}
              >
                <div className="h-8 w-8 rounded-xl flex items-center justify-center bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Trophy className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      NEW PR CRUSHED
                    </span>
                    <Sparkles className="h-2.5 w-2.5 text-amber-400" />
                  </div>
                  <p className="text-xs font-black text-white">{activeWorkout.stats.pr}</p>
                </div>
              </div>

              {/* Floating High-Tech Widget 2: Concentric Activity Rings (Framing bottom right) */}
              <div
                className="absolute -bottom-5 -right-3 sm:-right-6 z-20 hidden md:flex items-center gap-3 px-4 py-2.5 rounded-2xl shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105"
                style={{
                  background: 'rgba(10,13,32,0.92)',
                  border: '1px solid rgba(99,102,241,0.35)',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.65), 0 0 24px rgba(99,102,241,0.25)',
                }}
              >
                {/* Concentric rings SVG */}
                <div className="relative h-10 w-10 flex items-center justify-center shrink-0">
                  <svg className="h-10 w-10 -rotate-90" viewBox="0 0 44 44">
                    {/* Background tracks */}
                    <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(244,63,94,0.2)" strokeWidth="3.5" />
                    <circle cx="22" cy="22" r="13" fill="none" stroke="rgba(99,102,241,0.2)" strokeWidth="3.5" />
                    <circle cx="22" cy="22" r="8" fill="none" stroke="rgba(16,185,129,0.2)" strokeWidth="3.5" />
                    {/* Foreground animated circles */}
                    <circle
                      cx="22"
                      cy="22"
                      r="18"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="3.5"
                      strokeDasharray="113.1"
                      strokeDashoffset="25"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="13"
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="3.5"
                      strokeDasharray="81.7"
                      strokeDashoffset="18"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="8"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.5"
                      strokeDasharray="50.3"
                      strokeDashoffset="6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <Activity className="h-3.5 w-3.5 text-indigo-300 absolute" />
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">Daily Goals</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 px-1.5 py-0.2 rounded">
                      92%
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> Move
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" /> Reps
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Rest
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
