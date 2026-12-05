import { lazy, Suspense, useState } from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

const CoachChatBox = lazy(() => import('../chat/CoachChatBox.jsx'));

export default function HeroAiChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full">
      {/* Ambient background glow */}
      <div
        className="absolute -inset-4 rounded-3xl opacity-50 blur-3xl pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(124,58,237,0.2) 50%, transparent 80%)',
        }}
      />

      {!isOpen ? (
        /* ══════════════════════════════════════════════════════════════
           SHORT COMPACT TOGGLE (Takes very little space, just coach pic!)
           ══════════════════════════════════════════════════════════════ */
        <div
          onClick={() => setIsOpen(true)}
          className="group relative rounded-2xl p-3 sm:p-4 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(16,20,44,0.95) 0%, rgba(8,11,28,0.98) 100%)',
            border: '1px solid rgba(99,102,241,0.35)',
            boxShadow: '0 12px 36px rgba(0,0,0,0.5)',
          }}
        >
          {/* Top gloss line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.8), transparent)',
            }}
          />

          <div className="flex items-center justify-between gap-3 sm:gap-4">
            {/* Coach Image with Online Dot */}
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <div className="relative shrink-0">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl overflow-hidden p-0.5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-400 shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/images/ai-trainer-male.webp"
                    alt="Coach Alex"
                    width="64"
                    height="64"
                    decoding="async"
                    className="w-full h-full object-cover object-top rounded-[14px]"
                  />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-[#080b1c] animate-pulse" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-white truncate">Coach Alex</h2>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/25">
                    Online
                  </span>
                </div>
                <p className="text-xs text-indigo-200/70 truncate mt-0.5">
                  💬 Click to chat &bull; Ask any fitness or exercise question
                </p>
              </div>
            </div>

            {/* Messenger Open Toggle Button */}
            <button
              type="button"
              aria-label="Ask Coach Alex"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl font-bold px-3.5 py-2.5 sm:px-4 sm:py-2.5 text-xs text-white transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)',
                boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
              }}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Ask Coach</span>
              <Sparkles className="h-3 w-3 text-indigo-200" />
            </button>
          </div>
        </div>
      ) : (
        /* ══════════════════════════════════════════════════════════════
           EXPANDED CHATBOX VIEW (When opened)
           ══════════════════════════════════════════════════════════════ */
        <div className="h-[520px] sm:h-[550px] w-full">
          <Suspense
            fallback={
              <div className="h-full w-full rounded-3xl border border-indigo-500/30 bg-[#0b1024] flex items-center justify-center text-xs text-indigo-200">
                Loading Coach Alex...
              </div>
            }
          >
            <CoachChatBox onClose={() => setIsOpen(false)} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
