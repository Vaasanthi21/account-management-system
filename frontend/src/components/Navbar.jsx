import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/dashboard" className="navbar-logo">
          💳 Account Manager
        </Link>
        
        <div className="navbar-menu">
          <span className="navbar-user">
            👤 {user?.name}
          </span>
          
          <div className="navbar-links">
            <Link 
              to="/dashboard" 
              className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/send-money" 
              className={`navbar-link ${isActive('/send-money') ? 'active' : ''}`}
            >
              Send Money
            </Link>
            <Link 
              to="/statement" 
              className={`navbar-link ${isActive('/statement') ? 'active' : ''}`}
            >
              Statement
            </Link>
            <button onClick={logout} className="btn btn-secondary navbar-link">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
