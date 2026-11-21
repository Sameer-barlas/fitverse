import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load 76 exercises from JSON
let exercisesList = [];
try {
  const dataPath = path.join(__dirname, '..', 'seed', 'data', 'exercises.selected.json');
  if (fs.existsSync(dataPath)) {
    exercisesList = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  }
} catch (err) {
  console.warn('Could not load exercises.selected.json directly:', err.message);
}

// FitVerse Knowledge Base
const PLATFORM_KNOWLEDGE = [
  {
    topic: 'about_fitverse',
    keywords: ['fitverse', 'what is', 'what does', 'app', 'platform', 'purpose', 'about'],
    title: 'What is FitVerse?',
    content:
      'FitVerse is a modern, free home fitness platform and workout tracker. It calculates your BMI and age band to recommend a personalized 3-, 4-, or 5-day workout plan. It features 36 customized plans, a 76-exercise library with form instructions, an interactive workout logger with live timer, and visual progress analytics.',
    suggested: ['How does FitVerse choose my plan?', 'How do I log a workout?', 'Is FitVerse completely free?'],
  },
  {
    topic: 'personalized_plans',
    keywords: ['plan', 'recommend', 'bmi', 'how choose', 'algorithm', 'schedule', 'split', 'tailored', 'custom'],
    title: 'How FitVerse Recommends Workout Plans',
    content:
      'FitVerse assigns one of 36 deterministic plans tailored to your body by evaluating: 1) BMI category (underweight, normal, overweight, obese), 2) Experience level (beginner, intermediate, advanced), and 3) Age group (adult 18-39, midlife 40-54, senior 55+). Each plan features home-friendly exercises, balanced push/pull/leg movements, and progressive overload.',
    suggested: ['Can I choose my own exercises?', 'What exercises are included?', 'How do I change my fitness level?'],
  },
  {
    topic: 'pricing_cost',
    keywords: ['cost', 'free', 'price', 'subscription', 'credit card', 'pay', 'trial'],
    title: 'Is FitVerse Free?',
    content:
      'Yes, FitVerse is 100% free! All 36 workout plans, 76 exercise guides, workout logger, BMI assessment, and progress charts are accessible with no paywalls and no credit card required.',
    suggested: ['What features are free?', 'How do I create an account?', 'What is FitVerse?'],
  },
  {
    topic: 'workout_logging',
    keywords: ['log', 'track', 'record', 'reps', 'weight', 'sets', 'history', 'timer'],
    title: 'Workout Logging in FitVerse',
    content:
      'You can start any day of your recommended plan or build a custom session in the Workout Logger. Log your sets, reps, weight (kg), and track your rest timer. When completed, your session automatically syncs to your history and updates your total volume, streak, and charts.',
    suggested: ['Where can I see my progress?', 'Can I add custom exercises?', 'How do I start a workout?'],
  },
  {
    topic: 'analytics_progress',
    keywords: ['progress', 'charts', 'analytics', 'volume', 'streak', 'radar', 'stats'],
    title: 'FitVerse Progress & Analytics',
    content:
      'FitVerse tracks your consistency with an interactive activity grid, calculates total volume (kg lifted) week-over-week, tracks active weekly streaks, and displays a muscle group distribution chart to ensure balanced physique development.',
    suggested: ['How is total volume calculated?', 'What is weekly streak?', 'What is FitVerse?'],
  },
  {
    topic: 'safety_disclaimer',
    keywords: ['doctor', 'medical', 'safe', 'injury', 'pain', 'disclaimer', 'health'],
    title: 'Health & Safety Guidance',
    content:
      'FitVerse provides general fitness training suggestions and is not medical advice. BMI is an informative baseline but does not measure individual muscle mass or body composition. Always warm up, prioritize strict form over heavy weight, and consult a physician before starting a new fitness routine.',
    suggested: ['How do I avoid workout injuries?', 'How do I do a Bodyweight Squat?', 'What is FitVerse?'],
  },
];

// In-Memory Query Cache
const queryCache = new Map();
const MAX_CACHE_SIZE = 200;

// Common fitness keyword synonyms
const SYNONYMS = {
  abs: ['abdominals', 'core', 'stomach', 'belly'],
  pecs: ['chest', 'pectorals', 'push'],
  delts: ['shoulders', 'deltoids'],
  quads: ['quadriceps', 'legs', 'thighs'],
  hams: ['hamstrings', 'legs'],
  glutes: ['butt', 'hips'],
  lats: ['back', 'pull'],
  biceps: ['arms', 'pull'],
  triceps: ['arms', 'dips', 'push'],
  calves: ['calve', 'lower legs'],
  squats: ['squat'],
  pushups: ['push up', 'pushup', 'push-up'],
  pullups: ['pull up', 'pullup', 'pull-up'],
};

// Normalize text for token matching
function tokenize(text) {
  if (!text) return [];
  const clean = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim();
  const rawTokens = clean.split(/\s+/).filter((t) => t.length > 1);

  const tokens = new Set();
  rawTokens.forEach((tok) => {
    tokens.add(tok);
    // expand synonyms
    if (SYNONYMS[tok]) {
      SYNONYMS[tok].forEach((s) => tokens.add(s));
    }
  });
  return Array.from(tokens);
}

// Retrieve relevant context using BM25 / keyword scoring
export function retrieveContext(query) {
  const queryTokens = tokenize(query);
  const lowerQuery = query.toLowerCase().trim();

  // 1. Score Platform FAQs
  let bestFaq = null;
  let maxFaqScore = 0;

  for (const faq of PLATFORM_KNOWLEDGE) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (lowerQuery.includes(kw)) {
        score += 8;
      }
    }
    for (const tok of queryTokens) {
      if (faq.content.toLowerCase().includes(tok)) score += 1;
      if (faq.title.toLowerCase().includes(tok)) score += 3;
    }
    if (score > maxFaqScore) {
      maxFaqScore = score;
      bestFaq = faq;
    }
  }

  // 2. Score Exercises
  const scoredExercises = [];

  for (const ex of exercisesList) {
    let score = 0;
    const lowerName = ex.name.toLowerCase();

    // Direct name match or substring match
    if (lowerQuery === lowerName) {
      score += 60;
    } else if (lowerQuery.includes(lowerName)) {
      score += 40;
    } else {
      // Check partial words
      const exTokens = tokenize(ex.name);
      const matchCount = exTokens.filter((t) => queryTokens.includes(t)).length;
      if (matchCount > 0) {
        score += matchCount * 12;
      }
    }

    // Muscle group matching
    if (ex.primaryMuscles) {
      ex.primaryMuscles.forEach((m) => {
        if (queryTokens.includes(m.toLowerCase())) score += 8;
      });
    }
    if (ex.muscleGroup && queryTokens.includes(ex.muscleGroup.toLowerCase())) {
      score += 6;
    }
    if (ex.equipment && lowerQuery.includes(ex.equipment.toLowerCase())) {
      score += 4;
    }

    if (score > 6) {
      scoredExercises.push({ exercise: ex, score });
    }
  }

  scoredExercises.sort((a, b) => b.score - a.score);
  const topExercises = scoredExercises.slice(0, 2).map((item) => item.exercise);

  // Format context text
  const contextParts = [];
  const sources = [];
  let suggested = [];

  if (topExercises.length > 0) {
    topExercises.forEach((ex) => {
      sources.push(`Exercise: ${ex.name}`);
      contextParts.push(
        `[Exercise Guide: ${ex.name}]\n` +
          `- Target Muscles: ${ex.primaryMuscles?.join(', ') || ex.muscleGroup} (Secondary: ${
            ex.secondaryMuscles?.join(', ') || 'none'
          })\n` +
          `- Equipment: ${ex.equipment || 'bodyweight'} | Level: ${ex.level} | Mechanic: ${ex.mechanic || 'compound'}\n` +
          `- Instructions:\n${(ex.instructions || []).map((ins, i) => `  ${i + 1}. ${ins}`).join('\n')}`,
      );
    });

    suggested = [
      `What muscles do ${topExercises[0].name} work?`,
      `How many reps should I do for ${topExercises[0].name}?`,
      'What is FitVerse?',
    ];
  }

  if (bestFaq && maxFaqScore >= 8) {
    sources.unshift(`FitVerse: ${bestFaq.title}`);
    contextParts.unshift(`[FitVerse FAQ: ${bestFaq.title}]\n${bestFaq.content}`);
    if (suggested.length === 0) {
      suggested = bestFaq.suggested;
    }
  }

  // Fallback generic suggestion if empty
  if (suggested.length === 0) {
    suggested = ['What is FitVerse?', 'How to do a Bodyweight Squat?', 'How are plans recommended?'];
  }

  return {
    context: contextParts.join('\n\n'),
    sources,
    suggestedFollowups: suggested.slice(0, 3),
    hasExercise: topExercises.length > 0,
    topExercise: topExercises[0] || null,
    bestFaq,
  };
}

// Generate an intelligent fallback answer if API is unreachable
function generateRuleBasedReply(query, ragResult) {
  const { topExercise, bestFaq } = ragResult;

  if (topExercise) {
    const steps = (topExercise.instructions || []).slice(0, 3).join(' ');
    return `**${topExercise.name}** (${topExercise.level} level):\n- **Target Muscles**: ${
      topExercise.primaryMuscles?.join(', ') || topExercise.muscleGroup
    }\n- **Equipment**: ${topExercise.equipment}\n\n**How to perform:**\n${steps}`;
  }

  if (bestFaq) {
    return bestFaq.content;
  }

  return "FitVerse provides personalized 3-, 4-, or 5-day home workout plans based on your BMI, age band, and experience level. You can also explore our 76-exercise library, log your daily workouts with rest timers, and track your strength progress!";
}

// Main RAG answer generator
export async function answerQuestion(message, history = []) {
  const cleanMessage = (message || '').trim();
  if (!cleanMessage) {
    return {
      reply: "Hey there! I'm Alex, your FitVerse AI Fitness Coach. Ask me anything about our 76 exercises, proper execution, or how FitVerse works!",
      sources: ['FitVerse Welcome'],
      suggestedFollowups: ['What is FitVerse?', 'How do I do a Bodyweight Squat?', 'How does FitVerse pick my plan?'],
    };
  }

  // Check cache for identical queries
  const cacheKey = cleanMessage.toLowerCase();
  if (queryCache.has(cacheKey)) {
    return queryCache.get(cacheKey);
  }

  // Retrieve RAG Context
  const rag = retrieveContext(cleanMessage);

  // Check API key
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const fallbackReply = generateRuleBasedReply(cleanMessage, rag);
    const result = {
      reply: fallbackReply,
      sources: rag.sources.length ? rag.sources : ['FitVerse Knowledge'],
      suggestedFollowups: rag.suggestedFollowups,
    };
    queryCache.set(cacheKey, result);
    return result;
  }

  // Models to try (fastest and most cost-effective first)
  const modelsToTry = [
    'models/gemini-3.5-flash-lite',
    'models/gemini-3.1-flash-lite',
    'models/gemini-3.5-flash',
  ];

  const systemInstruction = `You are Alex, FitVerse's friendly, energetic AI fitness coach.
FitVerse is a free home workout planner and tracker with 36 BMI-tailored plans and a 76-exercise library.
Your job: Provide brief, accurate, encouraging, and clear fitness answers.
Rules:
1. Keep your reply concise (2 to 4 sentences or a clean bullet list). Fit users reading on mobile screens!
2. Prioritize accuracy using the provided FitVerse context.
3. If an exercise is asked about, give the primary form tip or instructions clearly.
4. If health/medical questions arise, remind them politely to consult a healthcare provider.
5. Do NOT output markdown headers (# or ##); use bold text, bullet points, or concise numbered lists.`;

  const promptContent = `Retrieved Context:\n${rag.context || 'FitVerse is a personalized home fitness planner and workout tracking platform.'}\n\nUser Question: ${cleanMessage}`;

  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${apiKey}`;
      const payload = {
        system_instruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          ...history.slice(-3).map((h) => ({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }],
          })),
          {
            role: 'user',
            parts: [{ text: promptContent }],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 320,
          topP: 0.85,
        },
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.warn(`Gemini model ${model} returned status ${response.status}:`, errText.slice(0, 120));
        continue; // Try fallback model
      }

      const data = await response.json();
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

      if (generatedText) {
        const result = {
          reply: generatedText,
          sources: rag.sources.length ? rag.sources : ['FitVerse Knowledge'],
          suggestedFollowups: rag.suggestedFollowups,
          exercise: rag.topExercise
            ? {
                name: rag.topExercise.name,
                primaryMuscles: rag.topExercise.primaryMuscles,
                equipment: rag.topExercise.equipment,
                level: rag.topExercise.level,
              }
            : null,
        };

        // Cache result
        if (queryCache.size >= MAX_CACHE_SIZE) {
          const firstKey = queryCache.keys().next().value;
          queryCache.delete(firstKey);
        }
        queryCache.set(cacheKey, result);

        return result;
      }
    } catch (err) {
      console.warn(`Gemini call error on ${model}:`, err.message);
    }
  }

  // If all models failed or rate limited, gracefully use rule-based reply
  const fallbackReply = generateRuleBasedReply(cleanMessage, rag);
  const fallbackResult = {
    reply: fallbackReply,
    sources: rag.sources.length ? rag.sources : ['FitVerse Knowledge'],
    suggestedFollowups: rag.suggestedFollowups,
  };
  queryCache.set(cacheKey, fallbackResult);
  return fallbackResult;
}
