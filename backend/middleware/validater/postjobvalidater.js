import { body } from 'express-validator';

export const validateJobPosting = [
  body('title').notEmpty().withMessage('Job title is required'),
  body('description').isLength({ min: 20 }).withMessage('Description too short'),
  body('salary').isNumeric().withMessage('Salary must be a number'),
];


