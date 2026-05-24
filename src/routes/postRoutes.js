import { Router } from 'express';
import {
  createPost,
  getFeed,
  getPost,
  updatePost,
  deletePost,
  getUserPosts,
} from '../controllers/postController.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { upload } from '../middleware/upload.js';
import { createPostValidator, updatePostValidator } from '../validators/postValidator.js';

const router = Router();

router.get('/feed', optionalAuth, getFeed);
router.get('/user/:userId', getUserPosts);
router.get('/:id', optionalAuth, getPost);
router.post('/', protect, upload.single('image'), createPostValidator, validate, createPost);
router.put('/:id', protect, updatePostValidator, validate, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
