import { body } from 'express-validator';

export const updateProfileValidator = [
  body('name').optional().trim().isLength({ max: 50 }),
  body('bio').optional().isLength({ max: 500 }),
  body('website').optional().isURL().withMessage('Website must be a valid URL'),
  body('location').optional().isLength({ max: 100 }),
];
