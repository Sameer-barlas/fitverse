import { Router } from 'express';
import { sendMessage, getSuggestions } from '../controllers/chatController.js';
import { chatMessageSchema } from '../validators/chatValidators.js';
import { validate } from '../middleware/validate.js';
import { chatLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.get('/suggestions', getSuggestions);
router.post('/', chatLimiter, validate(chatMessageSchema), sendMessage);

export default router;
