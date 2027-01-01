import moment from 'moment';
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Notification = sequelize.define(
  'Notification',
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
    message: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    is_read: {
      type: DataTypes.TINYINT(1),
      allowNull: false,
      defaultValue: 1,
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  },
  {
    tableName: 'notifications',
    timestamps: false,
  },
);

export async function createNotification(user_id, message) {
  const now = moment().valueOf();

  return Notification.create({
    user_id,
    message,
    is_read: 1,
    created_at: now,
    updated_at: now,
  });
}

export async function findNotificationsByUser(userId, page = 1) {
  const limit = 5;
  const currentPage = Math.max(1, Number(page) || 1);
  const offset = (currentPage - 1) * limit;

  const { rows, count } = await Notification.findAndCountAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });

  return {
    notifications: rows,
    total: count,
    page: currentPage,
    totalPages: Math.max(1, Math.ceil(count / limit)),
  };
}

export async function countUnreadNotifications(userId) {
  return Notification.count({
    where: { user_id: userId, is_read: 1 },
  });
}

export async function markNotificationAsRead(id, userId) {
  const notification = await Notification.findOne({
    where: { id, user_id: userId },
  });

  if (!notification) return null;

  return notification.update({
    is_read: 0,
    updated_at: moment().valueOf(),
  });
}

export async function markAllNotificationsAsRead(userId) {
  return Notification.update(
    {
      is_read: 0,
      updated_at: moment().valueOf(),
    },
    { where: { user_id: userId, is_read: 1 } },
  );
}

export default Notification;
