import { useState, useRef, useEffect } from 'react';
import CoachChatBox from './CoachChatBox.jsx';

export default function GlobalCoachWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const widgetRef = useRef(null);

  // Close when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div ref={widgetRef} className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40">
      {!isOpen ? (
        /* Short floating toggle button with Coach Alex image */
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 p-1 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, rgba(16,20,44,0.95), rgba(8,11,28,0.98))',
            border: '1px solid rgba(99,102,241,0.4)',
            boxShadow: '0 8px 30px rgba(99,102,241,0.35)',
          }}
          title="Chat with Coach Alex"
          aria-label="Chat with Coach Alex"
        >
          {/* Avatar with gradient ring */}
          <div className="relative shrink-0">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-400 shadow-md">
              <img
                src="/images/ai-trainer-male.webp"
                alt="Coach Alex"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
            {/* Green Online Pulse Dot */}
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-[#080b1c] animate-pulse" />
          </div>

          {/* Floating pill label */}
          <div className="hidden sm:flex flex-col pr-3.5 text-left">
            <span className="text-xs font-bold text-white leading-tight">Coach Alex</span>
            <span className="text-[10px] text-indigo-300/80 leading-tight">Ask a question &bull; AI</span>
          </div>
        </button>
      ) : (
        /* Floating Chat Window */
        <div className="w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[82vh] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
          <CoachChatBox onClose={() => setIsOpen(false)} />
        </div>
      )}
    </div>
  );
}
