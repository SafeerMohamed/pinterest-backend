import { Router } from 'express';
import { getProfile, updateProfile, followUser, unfollowUser } from '../controllers/userController.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validate } from '../middleware/validate.js';
import { updateProfileValidator } from '../validators/userValidator.js';

const router = Router();

router.put('/profile', protect, upload.single('image'), updateProfileValidator, validate, updateProfile);

// Follow routes (before /:username) — supports both URL patterns
router.post('/:userId/follow', protect, followUser);
router.delete('/:userId/follow', protect, unfollowUser);
router.post('/follow/:userId', protect, followUser);
router.delete('/follow/:userId', protect, unfollowUser);

router.get('/:username', optionalAuth, getProfile);

export default router;
