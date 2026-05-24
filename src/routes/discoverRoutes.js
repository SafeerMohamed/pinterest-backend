import { Router } from 'express';
import {
  getCategories,
  getTrending,
  getLatest,
  getRecommended,
} from '../controllers/discoverController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/categories', getCategories);
router.get('/trending', optionalAuth, getTrending);
router.get('/latest', optionalAuth, getLatest);
router.get('/recommended', optionalAuth, getRecommended);

export default router;
