import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import authRoutes from './authRoutes.js';
import profileRoutes from './profileRoutes.js';
import exerciseRoutes from './exerciseRoutes.js';
import planRoutes from './planRoutes.js';
import logRoutes from './logRoutes.js';
import statsRoutes from './statsRoutes.js';
import chatRoutes from './chatRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/exercises', exerciseRoutes);
router.use('/plans', planRoutes);
router.use('/logs', logRoutes);
router.use('/stats', statsRoutes);
router.use('/chat', chatRoutes);

export default router;
