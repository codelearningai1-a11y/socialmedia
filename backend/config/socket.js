const Notification = require('../models/Notification');

// Store connected users: { userId: socketId }
const connectedUsers = new Map();

const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // User registers their socket after authentication
    socket.on('register', (userId) => {
      connectedUsers.set(userId, socket.id);
      console.log(`User ${userId} registered with socket ${socket.id}`);
    });

    // Join community rooms for real-time updates
    socket.on('join_community', (communityId) => {
      socket.join(`community:${communityId}`);
      console.log(`Socket ${socket.id} joined community:${communityId}`);
    });

    // Leave community room
    socket.on('leave_community', (communityId) => {
      socket.leave(`community:${communityId}`);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      // Remove user from connected list
      for (const [userId, socketId] of connectedUsers.entries()) {
        if (socketId === socket.id) {
          connectedUsers.delete(userId);
          console.log(`User ${userId} disconnected`);
          break;
        }
      }
    });
  });
};

// Send notification to a specific user
const sendNotification = async (io, notification) => {
  try {
    const recipientSocketId = connectedUsers.get(notification.recipient.toString());

    if (recipientSocketId) {
      const populatedNotification = await Notification.findById(notification._id)
        .populate('sender', 'username displayName avatar')
        .populate('post', 'content')
        .populate('community', 'name slug');

      io.to(recipientSocketId).emit('notification', populatedNotification);
    }
  } catch (error) {
    console.error('Error sending socket notification:', error);
  }
};

// Broadcast to a community room
const broadcastToCommunity = (io, communityId, event, data) => {
  io.to(`community:${communityId}`).emit(event, data);
};

module.exports = {
  initializeSocket,
  sendNotification,
  broadcastToCommunity,
  connectedUsers,
};
