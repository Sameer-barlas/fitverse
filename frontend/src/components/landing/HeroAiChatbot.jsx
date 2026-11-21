import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  RefreshCw,
  X,
  Dumbbell,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Target,
  TrendingUp,
  HeartPulse,
  Bot,
  Minimize2,
} from 'lucide-react';
import { sendChatMessage } from '../../api/chatApi.js';

const QUICK_PROMPTS = [
  'What does FitVerse do?',
  'How do I do a Bodyweight Squat?',
  'How does FitVerse pick my plan?',
  'Is FitVerse completely free?',
];

const GUIDELINES = [
  {
    icon: Target,
    title: 'Smart Plan Allocation',
    badge: 'BMI & Age-Aware',
    accent: '#818cf8',
    summary:
      'FitVerse assigns one of 36 deterministic plans tailored to your BMI category (Underweight to Obese) and age bracket. Joint-friendly and low-impact modifications are automatically prioritized for higher BMI bands.',
    prompt: 'How does FitVerse calculate and choose my personalized workout plan?',
  },
  {
    icon: Dumbbell,
    title: 'Optimal Rep & Set Formulas',
    badge: 'Scientific Ranges',
    accent: '#34d399',
    summary:
      'Strength & Power: 5–8 reps • Muscle Growth (Hypertrophy): 8–12 reps • Endurance & Bodyweight: 12–20 reps. Rest 60–90 seconds between compound sets to maintain peak power output.',
    prompt: 'What rep range should I use for muscle building at home?',
  },
  {
    icon: TrendingUp,
    title: 'Progressive Overload Rule',
    badge: 'Consistent Growth',
    accent: '#fbbf24',
    summary:
      'Always prioritize strict form over ego lifting. Progress by adding 1 extra rep, an additional set, or pausing at peak contraction before increasing resistance.',
    prompt: 'How do I apply progressive overload to home workouts?',
  },
  {
    icon: HeartPulse,
    title: 'Joint Safety & Recovery',
    badge: 'Injury-Free',
    accent: '#f87171',
    summary:
      'Allow at least 48 hours of recovery before retraining the same primary muscle group. Always perform 5 minutes of dynamic joint warmups before starting any intense session.',
    prompt: 'What are the best recovery and warmup tips for home workouts?',
  },
];

// Helper to format bot markdown text cleanly
function FormattedBotMessage({ text }) {
  if (!text) return null;

  const lines = text.split('\n');

  return (
    <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-gray-200">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        // Bullet point
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          const content = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-indigo-400 mt-1 select-none font-bold">•</span>
              <span dangerouslySetInnerHTML={{ __html: formatBold(content) }} />
            </div>
          );
        }

        // Numbered list
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-violet-400 font-semibold text-[11px] mt-0.5 select-none">
                {numMatch[1]}.
              </span>
              <span dangerouslySetInnerHTML={{ __html: formatBold(numMatch[2]) }} />
            </div>
          );
        }

        // Standard paragraph
        return (
          <p key={idx} dangerouslySetInnerHTML={{ __html: formatBold(trimmed) }} />
        );
      })}
    </div>
  );
}

function formatBold(str) {
  return str.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
}

export default function HeroAiChatbot() {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'guidelines'
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'model',
      text: "Hey there! 👋 I'm Alex, your FitVerse AI Fitness Coach. Ask me how to perform any of our 76 home exercises with proper form, or how FitVerse builds your personalized workout routine!",
      sources: ['FitVerse Welcome'],
      suggestedFollowups: [
        'What does FitVerse do?',
        'How do I do a Bodyweight Squat?',
        'Is FitVerse completely free?',
      ],
      time: 'Just now',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll ONLY the inner chat messages container — NEVER scroll the whole page!
  const scrollChatToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      scrollChatToBottom();
      const timer = setTimeout(() => {
        if (window.innerWidth >= 768 && inputRef.current) {
          // preventScroll ensures focusing doesn't jump the page downwards!
          inputRef.current.focus({ preventScroll: true });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, activeTab]);

  const handleSend = async (messageText) => {
    const textToSend = (messageText || input).trim();
    if (!textToSend || loading) return;

    setActiveTab('chat');
    setIsOpen(true);

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Keep inner chat scrolled to bottom without moving the page
    setTimeout(scrollChatToBottom, 50);

    try {
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-4)
        .map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          text: m.text,
        }));

      const res = await sendChatMessage(textToSend, historyPayload);
      const data = res.data;

      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: data.reply,
        sources: data.sources || [],
        suggestedFollowups: data.suggestedFollowups || [],
        exercise: data.exercise || null,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I'm having a brief connection hiccup. Here's what you should know: FitVerse offers 36 tailored home plans, 76 guided exercises, and complete progress tracking — 100% free!",
        sources: ['FitVerse Knowledge'],
        suggestedFollowups: ['What is FitVerse?', 'How do I do a Push-Up?'],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      setTimeout(scrollChatToBottom, 50);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: "Chat cleared! I'm Coach Alex. What exercise or fitness question can I help you crush today?",
        sources: ['FitVerse AI'],
        suggestedFollowups: QUICK_PROMPTS.slice(0, 3),
        time: 'Just now',
      },
    ]);
  };

  return (
    <div className="relative w-full">
      {/* Ambient background glow */}
      <div
        className="absolute -inset-4 rounded-3xl opacity-50 blur-3xl pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(124,58,237,0.2) 50%, transparent 80%)',
        }}
      />

      {/* ══════════════════════════════════════════════════════════════
          STATE 1: WRAPPED TRAINEE MESSENGER CARD (Default Wrapped View)
          ══════════════════════════════════════════════════════════════ */}
      {!isOpen ? (
        <div
          className="relative rounded-3xl overflow-hidden p-6 sm:p-8 transition-all duration-300 group cursor-pointer hover:shadow-2xl"
          onClick={() => setIsOpen(true)}
          style={{
            background: 'linear-gradient(160deg, rgba(16,20,44,0.96) 0%, rgba(8,11,28,0.98) 100%)',
            border: '1px solid rgba(99,102,241,0.3)',
            boxShadow: '0 25px 60px -15px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
          }}
        >
          {/* Top gloss line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.8), transparent)',
            }}
          />

          {/* Online badge */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                Coach Alex Online
              </span>
            </div>

            <span className="text-[11px] font-semibold text-indigo-300 bg-indigo-500/15 px-2.5 py-1 rounded-full border border-indigo-500/20">
              ⚡ Instant AI Chat
            </span>
          </div>

          {/* Central Trainee Picture with Messenger Speech Bubble */}
          <div className="flex flex-col items-center text-center my-2">
            {/* Trainee Avatar with Glowing Ring */}
            <div className="relative mb-4">
              <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-3xl overflow-hidden shadow-2xl p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-400 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/images/ai-trainer-male.jpg"
                  alt="Coach Alex"
                  className="w-full h-full object-cover object-top rounded-[22px]"
                  loading="eager"
                />
              </div>

              {/* Floating Messenger Notification Icon */}
              <div
                className="absolute -bottom-2 -right-2 flex items-center justify-center h-10 w-10 rounded-2xl text-white shadow-xl border-2 border-[#090d20] transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                  boxShadow: '0 4px 16px rgba(99,102,241,0.5)',
                }}
              >
                <MessageSquare className="h-5 w-5" />
              </div>
            </div>

            {/* Messenger Speech Bubble Cue */}
            <div
              className="relative max-w-sm px-4 py-2.5 rounded-2xl mb-4 transition-all duration-300 group-hover:border-indigo-400/50"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              }}
            >
              <p className="text-xs sm:text-sm text-gray-200 font-medium">
                💬 <strong className="text-white font-bold">Have a question?</strong> Click to ask Coach Alex anything about exercises or FitVerse!
              </p>
            </div>

            {/* Coach Title */}
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Coach Alex
            </h3>
            <p className="text-xs text-indigo-300 font-medium mt-0.5">
              AI Fitness &amp; Exercise Form Guide
            </p>
          </div>

          {/* Quick Click Prompts */}
          <div className="mt-5 space-y-2" onClick={(e) => e.stopPropagation()}>
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-center">
              Tap a question to chat immediately
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QUICK_PROMPTS.slice(0, 2).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-xs font-medium text-gray-200 transition-all duration-200 hover:text-white hover:bg-indigo-600/25 hover:border-indigo-500/50 border border-white/8 bg-white/[0.03] cursor-pointer"
                >
                  <span className="truncate pr-1">{prompt}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Big Messenger Open Toggle Button */}
          <div className="mt-5 pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="w-full flex items-center justify-center gap-2.5 rounded-2xl font-bold px-6 py-3.5 text-sm text-white transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-xl"
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)',
                boxShadow: '0 8px 25px rgba(99,102,241,0.4)',
              }}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Ask Coach Alex (Open Chat)</span>
              <Sparkles className="h-4 w-4 text-indigo-200" />
            </button>
          </div>
        </div>
      ) : (
        /* ══════════════════════════════════════════════════════════════
            STATE 2: EXPANDED IN-CONTAINER CHATBOT / GUIDELINES
            ══════════════════════════════════════════════════════════════ */
        <div
          className="relative rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[520px] sm:h-[550px]"
          style={{
            background: 'linear-gradient(160deg, rgba(16,20,44,0.98) 0%, rgba(8,11,28,0.99) 100%)',
            border: '1px solid rgba(99,102,241,0.3)',
            boxShadow: '0 30px 70px -15px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
          }}
        >
          {/* Top gloss line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.8), transparent)',
            }}
          />

          {/* ── Messenger Chat Header with Wrap/Close Toggle ── */}
          <div
            className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 border-b border-white/10 shrink-0"
            style={{ background: 'rgba(10,13,32,0.92)' }}
          >
            {/* Trainee Info & Mode Switcher */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <div className="h-10 w-10 rounded-xl overflow-hidden border border-indigo-500/40 p-0.5 bg-gradient-to-tr from-indigo-500 to-purple-500">
                  <img
                    src="/images/ai-trainer-male.jpg"
                    alt="Coach Alex"
                    className="w-full h-full object-cover object-top rounded-[10px]"
                  />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0a0d20]" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white truncate">Coach Alex</h4>
                  <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/20 px-1.5 py-0.2 rounded">
                    RAG AI
                  </span>
                </div>
                <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online &bull; Ready to help
                </p>
              </div>
            </div>

            {/* Header Controls & Close / Wrap Toggle */}
            <div className="flex items-center gap-1.5">
              {/* Guidelines tab toggle */}
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'chat' ? 'guidelines' : 'chat')}
                className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-white/8 transition-colors cursor-pointer flex items-center gap-1.5"
                title={activeTab === 'chat' ? 'View Trainee Guidelines' : 'Back to Chat'}
              >
                {activeTab === 'chat' ? (
                  <>
                    <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                    <span className="hidden sm:inline">Guidelines</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Chat</span>
                  </>
                )}
              </button>

              {activeTab === 'chat' && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              )}

              {/* Close / Wrap Toggle Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Wrap / Minimize to Trainee Avatar"
                aria-label="Wrap Chat"
                className="p-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 border border-white/5 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* ── Content View: Chat vs Guidelines ── */}
          {activeTab === 'chat' ? (
            <>
              {/* Messages scroll box — Internal scroll only! */}
              <div
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4"
                style={{ scrollBehavior: 'smooth' }}
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div className="flex items-end gap-2 max-w-[88%] sm:max-w-[82%]">
                      {msg.role !== 'user' && (
                        <div className="h-6 w-6 rounded-lg overflow-hidden shrink-0 mb-1 border border-indigo-400/30">
                          <img
                            src="/images/ai-trainer-male.jpg"
                            alt="Coach Alex"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div
                        className={`p-3.5 rounded-2xl shadow-md ${
                          msg.role === 'user'
                            ? 'rounded-br-sm text-white'
                            : 'rounded-bl-sm text-gray-200'
                        }`}
                        style={
                          msg.role === 'user'
                            ? {
                                background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)',
                                boxShadow: '0 4px 16px rgba(99,102,241,0.3)',
                              }
                            : {
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.08)',
                              }
                        }
                      >
                        {msg.role === 'user' ? (
                          <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                        ) : (
                          <FormattedBotMessage text={msg.text} />
                        )}

                        {/* Source Context Tags */}
                        {msg.sources && msg.sources.length > 0 && msg.role !== 'user' && (
                          <div className="mt-2.5 pt-2 border-t border-white/5 flex flex-wrap items-center gap-1">
                            <span className="text-[10px] text-gray-400">Context:</span>
                            {msg.sources.map((s, i) => (
                              <span
                                key={i}
                                className="text-[10px] font-medium text-indigo-300 bg-indigo-500/15 px-2 py-0.5 rounded-md"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>

                    {/* Follow-up question chips */}
                    {msg.suggestedFollowups && msg.suggestedFollowups.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                        {msg.suggestedFollowups.map((followup, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSend(followup)}
                            disabled={loading}
                            className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-indigo-600/20 text-indigo-300 hover:text-white border border-indigo-500/20 transition-all cursor-pointer text-left truncate max-w-full"
                          >
                            &bull; {followup}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Loading indicator */}
                {loading && (
                  <div className="flex items-end gap-2 max-w-[80%]">
                    <div className="h-6 w-6 rounded-lg overflow-hidden shrink-0 border border-indigo-400/30">
                      <img
                        src="/images/ai-trainer-male.jpg"
                        alt="Coach Alex"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className="p-3 rounded-2xl rounded-bl-sm"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <div className="h-2 w-2 rounded-full bg-indigo-400 animate-bounce" />
                        <div
                          className="h-2 w-2 rounded-full bg-violet-400 animate-bounce"
                          style={{ animationDelay: '0.15s' }}
                        />
                        <div
                          className="h-2 w-2 rounded-full bg-purple-400 animate-bounce"
                          style={{ animationDelay: '0.3s' }}
                        />
                        <span className="text-[11px] text-gray-400 ml-1.5 font-medium">
                          Coach Alex is analyzing...
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Input Area */}
              <div
                className="p-3 sm:p-4 border-t border-white/10 shrink-0"
                style={{ background: 'rgba(8,11,28,0.95)' }}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Alex about exercises or FitVerse..."
                    disabled={loading}
                    maxLength={400}
                    className="flex-1 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(129,140,248,0.6)';
                      e.currentTarget.style.boxShadow = '0 0 12px rgba(99,102,241,0.2)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    aria-label="Send message"
                    className="h-10 w-10 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                      boxShadow: '0 2px 10px rgba(99,102,241,0.4)',
                    }}
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

                <div className="flex items-center justify-between text-[10px] text-gray-400 mt-2 px-1">
                  <span>⚡ Powered by FitVerse RAG &bull; Free guidance</span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="text-indigo-400 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Minimize2 className="h-3 w-3" />
                    <span>Wrap to Trainee</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Guidelines Tab View */
            <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 overflow-y-auto">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-base font-black text-white tracking-tight flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-indigo-400" />
                      <span>AI Trainee Guidelines</span>
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Core training principles built into FitVerse plans
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                    4 Pillars
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
                  {GUIDELINES.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        className="p-3 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-indigo-500/40 transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div
                              className="flex h-6 w-6 items-center justify-center rounded-lg"
                              style={{ background: `${item.accent}20` }}
                            >
                              <Icon className="h-3 w-3" style={{ color: item.accent }} />
                            </div>
                            <span
                              className="text-[9px] font-semibold px-1.5 py-0.2 rounded"
                              style={{ background: `${item.accent}15`, color: item.accent }}
                            >
                              {item.badge}
                            </span>
                          </div>
                          <h5 className="text-xs font-bold text-white mb-0.5">{item.title}</h5>
                          <p className="text-[11px] text-gray-300 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSend(item.prompt)}
                          className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer group-hover:underline"
                        >
                          <span>Ask Coach Alex about this</span>
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className="text-xs text-indigo-300 hover:text-white flex items-center gap-1 font-semibold"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Back to Live Chat</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                >
                  <Minimize2 className="h-3 w-3" />
                  <span>Wrap to Trainee</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
