import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import useAuthStore from '../store/authStore'
import useNotificationStore from '../store/notificationStore'
import { connectSocket, disconnectSocket } from '../services/socket'
import '../styles/navbar.css'

function Navbar() {
  const { user, logout } = useAuthStore()
  const { unreadCount, listenForNotifications } = useNotificationStore()

  useEffect(() => {
    if (user) {
      connectSocket(user.id)
      listenForNotifications()
    }
    return () => disconnectSocket()
  }, [user])

  const handleLogout = () => {
    disconnectSocket()
    logout()
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">◆</span> Enclave
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="nav-link">Discover</Link>
          
          {user ? (
            <>
              <Link to="/create-community" className="nav-link">+ Create</Link>
              <Link to="/notifications" className="nav-link nav-notif">
                🔔{unreadCount > 0 && <span className="badge">{unreadCount}</span>}
              </Link>
              <Link to="/profile" className="nav-link">{user.username}</Link>
              <button onClick={handleLogout} className="nav-btn logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-btn register-btn">
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
