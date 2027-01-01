import express from 'express';
import { create, getAll, getOne, remove, update } from '../controllers/taskController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import validateRequest from '../middlewares/validateRequest.js';
import taskSchema from '../schemas/taskSchema.js';

const router = express.Router();

// Every task endpoint requires a valid logged-in user cookie.
router.use(authMiddleware);

router.post('/', taskSchema, validateRequest, create);
router.get('/', getAll);
router.get('/:id', getOne);
router.put('/:id', taskSchema, validateRequest, update);
router.delete('/:id', remove);

export default router;
