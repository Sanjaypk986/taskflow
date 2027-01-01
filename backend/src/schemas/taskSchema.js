import { body } from 'express-validator';

const taskSchema = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .bail()
    .isLength({ max: 100 })
    .withMessage('Title must be at most 100 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .bail()
    .isLength({ max: 500 })
    .withMessage('Description must be at most 500 characters'),

  body('priority')
    .notEmpty()
    .withMessage('Priority is required')
    .bail()
    .isIn(['Low', 'Medium', 'High'])
    .withMessage('Select a valid priority'),

  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .bail()
    .isIn(['Pending', 'In Progress', 'Completed'])
    .withMessage('Select a valid status'),

  body('dueDate')
    .notEmpty()
    .withMessage('Due date is required')
    .bail()
    .isISO8601({ strict: true })
    .withMessage('Enter a valid due date'),
];

export default taskSchema;
