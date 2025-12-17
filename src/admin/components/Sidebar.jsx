import { Link, useLocation } from 'react-router-dom'
import '../styles/Sidebar.css'

const Sidebar = ({ isOpen, isMobile }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/products', icon: '💄', label: 'Products' },
    { path: '/admin/orders', icon: '📦', label: 'Orders' },
    { path: '/admin/users', icon: '👥', label: 'Users' },
    { path: '/admin/categories', icon: '🏷️', label: 'Categories' },
    { path: '/admin/settings', icon: '⚙️', label: 'Settings' }
  ]

  return (
    <div className={`admin-sidebar ${isOpen ? 'open' : 'closed'} ${isMobile && isOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">Zenvy</h2>
        <p className="sidebar-subtitle">Admin Panel</p>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="admin-info">
          <div className="admin-avatar">
            {(() => {
              const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{"name":"Admin"}')
              return adminUser.name.charAt(0).toUpperCase()
            })()}
          </div>
          <div className="admin-details">
            <p className="admin-name">
              {(() => {
                const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{"name":"Admin User"}')
                return adminUser.name
              })()}
            </p>
            <p className="admin-role">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar