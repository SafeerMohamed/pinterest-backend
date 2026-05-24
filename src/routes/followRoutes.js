import { Router } from 'express';
import { followUser, unfollowUser } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/:userId', protect, followUser);
router.delete('/:userId', protect, unfollowUser);

export default router;
