import { body } from 'express-validator';

// Matches name@example.com with a 2+ letter ending (same rule as frontend).
const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const registerSchema = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .bail()
    .matches(emailRegex)
    .withMessage('Enter a valid email address'),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .bail()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
    .matches(/[a-zA-Z]/)
    .withMessage('Password must contain at least one letter')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),

  body('confirmPassword')
    .notEmpty()
    .withMessage('Please confirm your password')
    .bail()
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords must match'),
];

export default registerSchema;
