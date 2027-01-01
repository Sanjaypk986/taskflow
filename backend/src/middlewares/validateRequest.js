import { validationResult } from 'express-validator';

// Reusable middleware: stops the request with 400 if validation rules failed.
function validateRequest(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array(),
    });
  }

  next();
}

export default validateRequest;
