import { useState } from 'react'
import '../styles/Header.css'

const Header = ({ onToggleSidebar, onLogout }) => {
  const [showNotifications, setShowNotifications] = useState(false)
  
  const notifications = [
    { id: 1, type: 'order', message: 'New order from Priya Sharma', time: '2 min ago' },
    { id: 2, type: 'user', message: 'New user registered', time: '15 min ago' },
    { id: 3, type: 'stock', message: 'Low stock alert: Face Serum', time: '1 hour ago' }
  ]

  return (
    <header className="admin-header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          ☰
        </button>
        <h1>Admin Dashboard</h1>
      </div>
      
      <div className="header-right">
        <div className="notifications">
          <button 
            className="notification-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            <span className="notification-badge">{notifications.length}</span>
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h4>Notifications</h4>
                <button onClick={() => setShowNotifications(false)}>×</button>
              </div>
              <div className="notification-list">
                {notifications.map(notif => (
                  <div key={notif.id} className="notification-item">
                    <div className="notif-icon">
                      {notif.type === 'order' ? '📦' : notif.type === 'user' ? '👤' : '⚠️'}
                    </div>
                    <div className="notif-content">
                      <p>{notif.message}</p>
                      <span>{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="admin-profile">
          <div className="profile-info">
            <span className="admin-name">Admin User</span>
            <span className="admin-role">Administrator</span>
          </div>
          <div className="profile-avatar">👤</div>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header