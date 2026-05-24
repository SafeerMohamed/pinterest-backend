import { Router } from 'express';
import { search, suggestions, trendingTags } from '../controllers/searchController.js';

const router = Router();

router.get('/', search);
router.get('/suggestions', suggestions);
router.get('/trending', trendingTags);

export default router;
