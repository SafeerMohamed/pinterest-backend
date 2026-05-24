import { Router } from 'express';
import authRoutes from './authRoutes.js';
import postRoutes from './postRoutes.js';
import userRoutes from './userRoutes.js';
import followRoutes from './followRoutes.js';
import discoverRoutes from './discoverRoutes.js';
import interactionRoutes from './interactionRoutes.js';
import searchRoutes from './searchRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/posts', postRoutes);
router.use('/follow', followRoutes);
router.use('/discover', discoverRoutes);
router.use('/users', userRoutes);
router.use('/interactions', interactionRoutes);
router.use('/search', searchRoutes);

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'PinSphere API is running', data: { version: '1.0.0' } });
});

export default router;
