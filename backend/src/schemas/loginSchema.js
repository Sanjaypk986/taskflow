import { body } from 'express-validator';

// Matches name@example.com with a 2+ letter ending (same rule as frontend).
const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const loginSchema = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .bail()
    .matches(emailRegex)
    .withMessage('Enter a valid email address'),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

export default loginSchema;
