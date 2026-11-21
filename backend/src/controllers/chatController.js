import { answerQuestion } from '../services/ragService.js';

export async function sendMessage(req, res, next) {
  try {
    const { message, history } = req.body;
    const result = await answerQuestion(message, history || []);
    res.json({
      status: 'success',
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

export function getSuggestions(_req, res) {
  res.json({
    status: 'success',
    data: {
      intro: "Hi, I'm Alex! Your FitVerse AI fitness coach. What would you like to know today?",
      suggestedQuestions: [
        'What does FitVerse do?',
        'How do I do a Bodyweight Squat?',
        'How does FitVerse pick my plan?',
        'Is FitVerse completely free?',
        'How do I perform Push-Ups properly?',
      ],
    },
  });
}
