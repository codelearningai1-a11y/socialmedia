import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import useNotificationStore from '../store/notificationStore'
import '../styles/pages.css'

const API_BASE = 'http://localhost:5000/api'

function Notifications() {
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const { notifications, setNotifications, setUnreadCount, markAsRead, markAllRead } = useNotificationStore()
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    fetchNotifications()
  }, [user])

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`${API_BASE}/notifications`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setNotifications(data.notifications)
      setUnreadCount(data.unreadCount)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleRead = async (id) => {
    markAsRead(id)
    await fetch(`${API_BASE}/notifications/${id}/read`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    })
  }

  const handleReadAll = async () => {
    markAllRead()
    await fetch(`${API_BASE}/notifications/read-all`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    })
  }

  if (!user) return null

  return (
    <div className="page">
      <div className="notif-header">
        <h2>Notifications</h2>
        {notifications.length > 0 && (
          <button className="btn-secondary" onClick={handleReadAll}>Mark all read</button>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : notifications.length === 0 ? (
        <p className="empty">No notifications yet</p>
      ) : (
        <div className="notif-list">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`notif-item ${n.isRead ? '' : 'unread'}`}
              onClick={() => handleRead(n._id)}
            >
              <strong>{n.sender?.displayName || n.sender?.username}</strong>{' '}
              {n.message}
              <span className="notif-time">
                {new Date(n.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Notifications
