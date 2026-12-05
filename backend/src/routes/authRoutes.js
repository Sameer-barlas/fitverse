import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { registerSchema, loginSchema, googleAuthSchema } from '../validators/authValidators.js';
import { register, login, googleAuth, logout, me } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/google', authLimiter, validate(googleAuthSchema), googleAuth);
router.post('/logout', logout);
router.get('/me', protect, me);

export default router;
