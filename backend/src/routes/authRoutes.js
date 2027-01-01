import express from 'express';
import { getProfile, login, logout, register } from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validateRequest from '../middlewares/validateRequest.js';
import loginSchema from '../schemas/loginSchema.js';
import registerSchema from '../schemas/registerSchema.js';

const router = express.Router();

router.post('/register', registerSchema, validateRequest, register);
router.post('/login', loginSchema, validateRequest, login);
router.post('/logout', logout);
router.get('/profile', authMiddleware, getProfile);

export default router;
