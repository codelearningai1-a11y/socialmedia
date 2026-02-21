const Notification = require('../models/Notification');

exports.getNotifications = async (req, res) => {
  try {
    const { limit = 20, page = 1 } = req.query;

    const notifications = await Notification.find({ recipient: req.userId })
      .populate('sender', 'username displayName avatar')
      .populate('post', 'content')
      .populate('comment', 'content')
      .populate('community', 'name slug')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Notification.countDocuments({ recipient: req.userId });
    const unreadCount = await Notification.countDocuments({
      recipient: req.userId,
      isRead: false,
    });

    res.json({
      notifications,
      unreadCount,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notifications', error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { notificationId } = req.params;

    await Notification.findByIdAndUpdate(notificationId, { isRead: true });

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to mark notification', error: error.message });
  }
};

exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.userId, isRead: false },
      { isRead: true }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to mark notifications', error: error.message });
  }
};

exports.deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;

    await Notification.findByIdAndDelete(notificationId);

    res.json({ message: 'Notification deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete notification', error: error.message });
  }
};

// Helper: create and emit a notification
exports.createNotification = async (io, { recipient, sender, type, post, comment, community, message }) => {
  // Don't notify yourself
  if (recipient.toString() === sender.toString()) return null;

  try {
    const notification = new Notification({
      recipient,
      sender,
      type,
      post,
      comment,
      community,
      message,
    });

    await notification.save();

    // Send real-time notification via Socket.IO
    const { sendNotification } = require('../config/socket');
    await sendNotification(io, notification);

    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
    return null;
  }
};
