import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  RefreshCw,
  X,
  Dumbbell,
  CheckCircle2,
  Bot,
  User,
  Zap,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { sendChatMessage } from '../../api/chatApi.js';

const QUICK_PROMPTS = [
  'What does FitVerse do?',
  'How do I do a Bodyweight Squat?',
  'How does FitVerse pick my plan?',
  'Is FitVerse completely free?',
];

// Helper to format bot markdown text cleanly without full markdown parser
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
              <span className="text-indigo-400 mt-1 select-none">•</span>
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
  // Replace **text** with <strong class="text-white font-semibold">text</strong>
  return str.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
}

export default function HeroAiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'model',
      text: "Hey there! 👋 I'm Maya, your FitVerse AI Fitness Coach. Ask me how to perform any of our 76 home exercises, or discover how FitVerse crafts your custom 36-plan routine!",
      sources: ['FitVerse Welcome'],
      suggestedFollowups: [
        'What does FitVerse do?',
        'How do I do a Bodyweight Squat?',
        'Is FitVerse 100% free?',
      ],
      time: 'Just now',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // focus input when opened on non-touch devices
      const timer = setTimeout(() => {
        if (window.innerWidth >= 768) {
          inputRef.current?.focus();
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages]);

  const handleSend = async (messageText) => {
    const textToSend = (messageText || input).trim();
    if (!textToSend || loading) return;

    // Open chat window if clicking prompt from preview card
    if (!isOpen) {
      setIsOpen(true);
    }

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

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
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: "Chat cleared! What would you like to know about exercises or FitVerse?",
        sources: ['FitVerse AI'],
        suggestedFollowups: QUICK_PROMPTS.slice(0, 3),
        time: 'Just now',
      },
    ]);
  };

  return (
    <div className="relative w-full">
      {/* Ambient glowing backlight */}
      <div
        className="absolute -inset-4 rounded-3xl opacity-60 blur-3xl pointer-events-none -z-10 transition-colors duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(124,58,237,0.18) 50%, transparent 80%)',
        }}
      />

      {/* Main Glassmorphic Container */}
      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-500"
        style={{
          background: 'linear-gradient(160deg, rgba(16,20,44,0.96) 0%, rgba(8,11,28,0.98) 100%)',
          border: '1px solid rgba(99,102,241,0.25)',
          boxShadow: '0 30px 70px -15px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      >
        {/* Top glossy hairline accent */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.8), transparent)',
          }}
        />

        {/* ══════════════════════════════════════════════════════════
            VIEW 1: COACH PREVIEW CARD (When closed)
            ══════════════════════════════════════════════════════════ */}
        {!isOpen ? (
          <div className="p-5 sm:p-7 flex flex-col justify-between min-h-[500px] sm:min-h-[540px]">
            {/* Top Bar: Status & Trainee Badge */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                  AI Trainer Online
                </span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20">
                <Sparkles className="h-3 w-3 text-indigo-400" />
                <span>Fast RAG Intelligence</span>
              </div>
            </div>

            {/* Trainee Presentation Section */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 my-auto py-2">
              {/* Smiling Trainee AI Avatar with glowing ring */}
              <div className="relative shrink-0 group cursor-pointer" onClick={() => setIsOpen(true)}>
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden shadow-2xl p-0.5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/images/ai-trainee-smiling.jpg"
                    alt="Maya - FitVerse AI Fitness Coach"
                    className="w-full h-full object-cover object-top rounded-2xl"
                    loading="eager"
                  />
                  {/* Subtle vignette gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Trainee Mini Floating Badge */}
                <div className="absolute -bottom-2 -right-2 flex items-center justify-center h-8 w-8 rounded-xl bg-indigo-600 text-white shadow-lg border-2 border-[#0d1025]">
                  <Dumbbell className="h-4 w-4" />
                </div>
              </div>

              {/* Trainee Details & Speech Bubble */}
              <div className="text-center sm:text-left flex-1 min-w-0">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Coach Maya
                  </h3>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide uppercase bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm">
                    FITVERSE AI
                  </span>
                </div>

                <p className="text-xs text-indigo-300 font-medium mt-0.5">
                  Exercise Form Expert &amp; Workout Advisor
                </p>

                {/* Speech prompt bubble */}
                <div
                  onClick={() => setIsOpen(true)}
                  className="mt-3.5 p-3 sm:p-3.5 rounded-2xl cursor-pointer transition-all duration-200 hover:border-indigo-400/50 hover:bg-white/[0.06]"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    &ldquo;Hey! I can explain proper exercise technique, recommend reps, or guide you
                    through FitVerse&apos;s custom workout plans. Tap below to chat!&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Prompt Pills */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-1">
                <span>Frequently Asked Questions</span>
                <span className="text-indigo-400">Click to ask</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-xs font-medium text-gray-200 transition-all duration-200 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/40 border border-white/5 bg-white/[0.02] cursor-pointer group"
                  >
                    <span className="truncate pr-1">{prompt}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-indigo-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Open Chat CTA Button */}
            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 rounded-2xl font-bold px-6 py-3.5 text-sm text-white transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg hover:shadow-indigo-500/25"
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)',
                  boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                }}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Chat with AI Trainer</span>
                <ArrowRight className="h-4 w-4 ml-0.5" />
              </button>

              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span>Instant &amp; 100% Free</span>
              </div>
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════
             VIEW 2: ACTIVE IN-CONTAINER CHATBOT
             ══════════════════════════════════════════════════════════ */
          <div className="flex flex-col h-[520px] sm:h-[560px]">
            {/* Chatbot Header */}
            <div
              className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5 border-b border-white/10 shrink-0"
              style={{ background: 'rgba(10,13,32,0.85)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <div className="h-10 w-10 rounded-xl overflow-hidden border border-indigo-500/40 p-0.5 bg-gradient-to-tr from-indigo-500 to-purple-500">
                    <img
                      src="/images/ai-trainer-avatar.jpg"
                      alt="Maya Avatar"
                      className="w-full h-full object-cover object-top rounded-[10px]"
                    />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0a0d20]" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white truncate">Coach Maya</h4>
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

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize Chat"
                  aria-label="Minimize Chat"
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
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
                          src="/images/ai-trainer-avatar.jpg"
                          alt="Maya"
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

                      {/* Source tag if present */}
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

              {/* Typing loader */}
              {loading && (
                <div className="flex items-end gap-2 max-w-[80%]">
                  <div className="h-6 w-6 rounded-lg overflow-hidden shrink-0 border border-indigo-400/30">
                    <img
                      src="/images/ai-trainer-avatar.jpg"
                      alt="Maya"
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
                        Consulting exercise guides...
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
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
                  placeholder="Ask about exercises or FitVerse..."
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
                <span>⚡ Powered by FitVerse RAG &amp; Gemini Flash-Lite</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-indigo-400 hover:underline cursor-pointer"
                >
                  View Coach Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
