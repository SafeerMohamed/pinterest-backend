import { Router } from 'express';
import {
  toggleLike,
  toggleSave,
  getSavedPosts,
  addComment,
  getComments,
  deleteComment,
} from '../controllers/interactionController.js';
import { protect } from '../middleware/auth.js';
import { body } from 'express-validator';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.post('/like/:postId', toggleLike);
router.post('/save/:postId', toggleSave);
router.get('/saved', getSavedPosts);
router.get('/comments/:postId', getComments);
router.post(
  '/comments/:postId',
  body('text').trim().notEmpty().withMessage('Comment text is required'),
  validate,
  addComment
);
router.delete('/comments/:id', deleteComment);

export default router;
