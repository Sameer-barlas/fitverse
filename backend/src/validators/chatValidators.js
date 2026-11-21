import { z } from 'zod';

export const chatMessageSchema = {
  body: z.object({
    message: z
      .string({ required_error: 'Message is required' })
      .trim()
      .min(1, 'Message cannot be empty')
      .max(500, 'Message is too long (maximum 500 characters)'),
    history: z
      .array(
        z.object({
          role: z.enum(['user', 'model', 'assistant']),
          text: z.string().max(1000),
        }),
      )
      .optional()
      .default([]),
  }),
};
