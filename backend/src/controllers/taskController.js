import { createNotification } from '../models/Notification.js';
import {
  createTask,
  deleteTask,
  findTaskById,
  findTasksByUser,
  updateTask,
} from '../models/Task.js';

export async function create(req, res) {
  try {
    const { title, description, priority, status, dueDate } = req.body;
    const data = { userId: req.user.id, title, description, priority, status, dueDate };

    const task = await createTask(data);
    await createNotification(req.user.id, `Task "${task.title}" created`);

    return res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    console.error('Create task error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function getAll(req, res) {
  try {
    const filters = {
      userId: req.user.id,
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search,
      status: req.query.status,
      priority: req.query.priority,
      sortBy: req.query.sortBy,
    };

    const result = await findTasksByUser(filters);

    return res.status(200).json(result);
  } catch (error) {
    console.error('Get tasks error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function getOne(req, res) {
  try {
    const task = await findTaskById(req.params.id, req.user.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.status(200).json({ task });
  } catch (error) {
    console.error('Get task error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function update(req, res) {
  try {
    const { title, description, priority, status, dueDate } = req.body;
    const data = { title, description, priority, status, dueDate };

    const task = await updateTask(req.params.id, req.user.id, data);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await createNotification(req.user.id, `Task "${task.title}" updated`);

    return res.status(200).json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    console.error('Update task error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function remove(req, res) {
  try {
    const task = await deleteTask(req.params.id, req.user.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await createNotification(req.user.id, `Task "${task.title}" deleted`);

    return res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}
