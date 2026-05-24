import { body } from 'express-validator';
import { POST_CATEGORIES } from '../constants/index.js';

export const createPostValidator = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }),
  body('description').optional().isLength({ max: 2000 }),
  body('category').optional().isIn(POST_CATEGORIES).withMessage('Invalid category'),
  body('tags').optional(),
];

export const updatePostValidator = [
  body('title').optional().trim().isLength({ max: 120 }),
  body('description').optional().isLength({ max: 2000 }),
  body('category').optional().isIn(POST_CATEGORIES),
];
