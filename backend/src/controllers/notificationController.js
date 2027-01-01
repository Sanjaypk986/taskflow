import {
  countUnreadNotifications,
  findNotificationsByUser,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '../models/Notification.js';

export async function getAll(req, res) {
  try {
    const result = await findNotificationsByUser(req.user.id, req.query.page);
    const unreadCount = await countUnreadNotifications(req.user.id);
    return res.status(200).json({ ...result, unreadCount });
  } catch (error) {
    console.error('Get notifications error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function getUnreadCount(req, res) {
  try {
    const unreadCount = await countUnreadNotifications(req.user.id);
    return res.status(200).json({ unreadCount });
  } catch (error) {
    console.error('Get unread count error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function markAsRead(req, res) {
  try {
    const notification = await markNotificationAsRead(req.params.id, req.user.id);

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    return res.status(200).json({
      message: 'Notification marked as read',
      notification,
    });
  } catch (error) {
    console.error('Mark notification read error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}

export async function markAllAsRead(req, res) {
  try {
    await markAllNotificationsAsRead(req.user.id);
    return res.status(200).json({ message: 'All notifications marked as read' });
  } catch (error) {
    console.error('Mark all notifications read error:', error);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
}
