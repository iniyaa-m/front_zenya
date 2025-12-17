import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminLogin.css'

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simple authentication check
    if (formData.email === 'admin@zenvy.com' && formData.password === 'admin123') {
      localStorage.setItem('adminToken', 'admin-authenticated')
      localStorage.setItem('adminUser', JSON.stringify({ name: 'Admin User', email: formData.email }))
      navigate('/admin/dashboard')
    } else {
      alert('Invalid credentials. Use: admin@zenvy.com / admin123')
    }
    setIsLoading(false)
  }

  return (
    <div className="admin-login">
      <div className="login-container">
        <div className="login-card">
          <div className="brand-section">
            <h1>Zenvy</h1>
            <p>Admin Dashboard</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Admin Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Login as Admin'}
            </button>
          </form>
          
          <div className="demo-credentials">
            <small>Demo: admin@zenvy.com / admin123</small>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin