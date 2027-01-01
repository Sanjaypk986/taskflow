import moment from 'moment';
import { DataTypes, Op } from 'sequelize';
import sequelize from '../config/db.js';

const Task = sequelize.define(
  'Task',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('Low', 'Medium', 'High'),
      allowNull: false,
      defaultValue: 'Medium',
    },
    status: {
      type: DataTypes.ENUM('Pending', 'In Progress', 'Completed'),
      allowNull: false,
      defaultValue: 'Pending',
    },
    due_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    deleted_at: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
  },
  {
    tableName: 'tasks',
    timestamps: false,
  },
);

export async function createTask(data) {
  const now = moment().valueOf();

  return Task.create({
    user_id: data.userId,
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: data.status,
    due_date: data.dueDate,
    created_at: now,
    updated_at: now,
  });
}

export async function findTasksByUser(filters) {
  const { userId, search, status, priority, sortBy } = filters;
  const where = { user_id: userId, deleted_at: null };

  if (search && search.trim()) {
    where.title = { [Op.like]: `%${search.trim()}%` };
  }

  if (status && status !== 'All') {
    where.status = status;
  }

  if (priority && priority !== 'All') {
    where.priority = priority;
  }

  // Only allow created_at or due_date for sorting.
  const orderColumn = sortBy === 'due_date' ? 'due_date' : 'created_at';
  const orderDirection = orderColumn === 'due_date' ? 'ASC' : 'DESC';

  return Task.findAll({
    where,
    order: [[orderColumn, orderDirection]],
  });
}

export async function findTaskById(id, userId) {
  return Task.findOne({ where: { id, user_id: userId, deleted_at: null } });
}

export async function updateTask(id, userId, data) {
  const task = await Task.findOne({ where: { id, user_id: userId, deleted_at: null } });
  if (!task) return null;

  return task.update({
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: data.status,
    due_date: data.dueDate,
    updated_at: moment().valueOf(),
  });
}

export async function deleteTask(id, userId) {
  const task = await Task.findOne({ where: { id, user_id: userId, deleted_at: null } });
  if (!task) return null;

  // Soft delete: store deleted_at timestamp instead of removing the row.
  return task.update({ deleted_at: moment().valueOf() });
}

export default Task;
