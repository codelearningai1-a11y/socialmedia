import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:5000'

let socket = null

export const connectSocket = (userId) => {
  if (socket?.connected) return socket

  socket = io(SOCKET_URL, { transports: ['websocket'] })

  socket.on('connect', () => {
    socket.emit('register', userId)
  })

  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const joinCommunity = (communityId) => {
  socket?.emit('join_community', communityId)
}

export const leaveCommunity = (communityId) => {
  socket?.emit('leave_community', communityId)
}

export const onNotification = (callback) => {
  socket?.on('notification', callback)
}

export const onNewPost = (callback) => {
  socket?.on('new_post', callback)
}

export const getSocket = () => socket
