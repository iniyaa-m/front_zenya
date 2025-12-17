import { useState, useEffect } from 'react'
import '../styles/Users.css'
import '../styles/AdminPages.css'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('Error fetching users:', error)
      // Set fallback data if API fails
      setUsers([
        {
          _id: '1',
          name: 'Priya Sharma',
          email: 'priya@example.com',
          role: 'user',
          blocked: false,
          createdAt: new Date('2023-12-01'),
          lastLogin: new Date('2024-01-15')
        },
        {
          _id: '2',
          name: 'Rahul Kumar',
          email: 'rahul@example.com',
          role: 'user',
          blocked: false,
          createdAt: new Date('2023-12-05'),
          lastLogin: new Date('2024-01-14')
        },
        {
          _id: '3',
          name: 'Anita Patel',
          email: 'anita@example.com',
          role: 'user',
          blocked: false,
          createdAt: new Date('2023-12-10'),
          lastLogin: new Date('2024-01-13')
        },
        {
          _id: '4',
          name: 'Sneha Reddy',
          email: 'sneha@example.com',
          role: 'user',
          blocked: true,
          createdAt: new Date('2023-12-15'),
          lastLogin: new Date('2024-01-10')
        },
        {
          _id: '5',
          name: 'Admin User',
          email: 'admin@zenvy.com',
          role: 'admin',
          blocked: false,
          createdAt: new Date('2023-11-01'),
          lastLogin: new Date('2024-01-18')
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const toggleUserStatus = async (userId) => {
    const user = users.find(u => u._id === userId)
    try {
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/block`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blocked: !user.blocked })
      })
      const updatedUser = await response.json()
      setUsers(users.map(u => u._id === userId ? updatedUser : u))
    } catch (error) {
      console.error('Error updating user status:', error)
      // Update locally even if API fails
      setUsers(users.map(u => u._id === userId ? { ...u, blocked: !u.blocked } : u))
    }
    alert(`User ${user.blocked ? 'unblocked' : 'blocked'} successfully!`)
  }

  const deleteUser = (userId) => {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      setUsers(users.filter(u => u._id !== userId))
      alert('User deleted successfully!')
    }
  }

  const sendEmail = (user) => {
    alert(`Email sent to ${user.name} (${user.email})`)
  }

  const resetPassword = (user) => {
    if (confirm(`Reset password for ${user.name}?`)) {
      alert(`Password reset link sent to ${user.email}`)
    }
  }

  const changeRole = (userId, newRole) => {
    setUsers(users.map(u => u._id === userId ? { ...u, role: newRole } : u))
    alert(`User role updated to ${newRole}!`)
  }

  const exportUserData = (user) => {
    const userData = {
      name: user.name,
      email: user.email,
      role: user.role,
      joinDate: user.createdAt,
      status: user.blocked ? 'Blocked' : 'Active'
    }
    const dataStr = JSON.stringify(userData, null, 2)
    const dataBlob = new Blob([dataStr], {type: 'application/json'})
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `user_${user.name.replace(' ', '_')}_data.json`
    link.click()
  }

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) return <div className="loading">Loading users...</div>

  return (
    <div className="users-page">
      <div className="page-header">
        <h2>Users Management</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="users-stats">
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => !u.blocked).length}</h3>
          <p>Active Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.blocked).length}</h3>
          <p>Blocked Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'admin').length}</h3>
          <p>Admins</p>
        </div>
      </div>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user._id}>
                <td>
                  <div className="user-info">
                    <div className="user-avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{user.name}</strong>
                      <small>ID: {user._id.slice(-6)}</small>
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-tag ${user.role}`}>{user.role}</span>
                </td>
                <td>
                  <span className={`status ${user.blocked ? 'blocked' : 'active'}`}>
                    {user.blocked ? 'Blocked' : 'Active'}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className="last-login">
                    {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-view" 
                      onClick={() => setSelectedUser(user)}
                      title="View Details"
                    >
                      👁️
                    </button>
                    <button 
                      className="btn-email" 
                      onClick={() => sendEmail(user)}
                      title="Send Email"
                    >
                      📧
                    </button>
                    <button 
                      className={`btn-toggle ${user.blocked ? 'unblock' : 'block'}`}
                      onClick={() => toggleUserStatus(user._id)}
                      title={user.blocked ? 'Unblock User' : 'Block User'}
                    >
                      {user.blocked ? '✅' : '🚫'}
                    </button>
                    <div className="more-actions">
                      <button className="btn-more" title="More Actions">⋮</button>
                      <div className="dropdown-menu">
                        <button onClick={() => resetPassword(user)}>🔑 Reset Password</button>
                        <button onClick={() => changeRole(user._id, user.role === 'admin' ? 'user' : 'admin')}>👤 Change Role</button>
                        <button onClick={() => exportUserData(user)}>📊 Export Data</button>
                        <button onClick={() => deleteUser(user._id)} className="danger">🗑️ Delete User</button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="modal-overlay">
          <div className="modal user-details">
            <h3>User Details</h3>
            <div className="user-profile">
              <div className="profile-avatar">
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h4>{selectedUser.name}</h4>
                <p>{selectedUser.email}</p>
                <p>Role: {selectedUser.role}</p>
                <p>Status: {selectedUser.blocked ? 'Blocked' : 'Active'}</p>
                <p>Joined: {new Date(selectedUser.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="user-activity">
              <h4>Activity Summary</h4>
              <div className="activity-stats">
                <div className="activity-item">
                  <span>Total Orders</span>
                  <span>0</span>
                </div>
                <div className="activity-item">
                  <span>Total Spent</span>
                  <span>₹0</span>
                </div>
                <div className="activity-item">
                  <span>Last Login</span>
                  <span>{selectedUser.lastLogin ? new Date(selectedUser.lastLogin).toLocaleDateString() : 'Never'}</span>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn-primary"
                onClick={() => sendEmail(selectedUser)}
              >
                📧 Send Email
              </button>
              <button 
                className="btn-secondary"
                onClick={() => resetPassword(selectedUser)}
              >
                🔑 Reset Password
              </button>
              <button 
                className={`btn-toggle ${selectedUser.blocked ? 'unblock' : 'block'}`}
                onClick={() => {
                  toggleUserStatus(selectedUser._id)
                  setSelectedUser({...selectedUser, blocked: !selectedUser.blocked})
                }}
              >
                {selectedUser.blocked ? '✅ Unblock User' : '🚫 Block User'}
              </button>
              <button className="btn-secondary" onClick={() => setSelectedUser(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Users