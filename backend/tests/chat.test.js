import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { retrieveContext, answerQuestion } from '../src/services/ragService.js';

describe('Chat & RAG API', () => {
  it('retrieveContext finds matching exercise instructions for squats', () => {
    const result = retrieveContext('How do I do a Bodyweight Squat?');
    expect(result.hasExercise).toBe(true);
    expect(result.topExercise.name).toContain('Squat');
    expect(result.sources.length).toBeGreaterThan(0);
    expect(result.context).toContain('Target Muscles');
  });

  it('retrieveContext finds FitVerse platform info for general questions', () => {
    const result = retrieveContext('What is FitVerse and is it free?');
    expect(result.bestFaq).toBeTruthy();
    expect(result.context).toContain('FitVerse');
  });

  it('answerQuestion generates a clear, helpful reply with sources', async () => {
    const res = await answerQuestion('What does FitVerse do?');
    expect(res.reply).toBeTruthy();
    expect(typeof res.reply).toBe('string');
    expect(res.sources.length).toBeGreaterThan(0);
    expect(res.suggestedFollowups.length).toBeGreaterThan(0);
  });

  it('GET /api/chat/suggestions returns introductory prompt and questions', async () => {
    const res = await request(app).get('/api/chat/suggestions');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.suggestedQuestions.length).toBeGreaterThan(2);
  });

  it('POST /api/chat answers a user question with 200 OK', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({
        message: 'How do I do a push up?',
      });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.reply).toBeTruthy();
    expect(res.body.data.sources).toBeInstanceOf(Array);
  });

  it('POST /api/chat validates empty message with 400 VALIDATION_ERROR', async () => {
    const res = await request(app).post('/api/chat').send({ message: '   ' });
    expect(res.status).toBe(400);
  });
});
