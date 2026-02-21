import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import '../styles/navbar.css'

function Navbar() {
  const { user, logout } = useAuthStore()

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
              <Link to="/profile" className="nav-link">{user.username}</Link>
              <button onClick={logout} className="nav-btn logout-btn">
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
