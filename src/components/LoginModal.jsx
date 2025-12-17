import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './LoginModal.css'

const LoginModal = () => {
  const { state, dispatch } = useApp()
  const [isSignup, setIsSignup] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  })

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/auth'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Try backend authentication first
      const url = isSignup
        ? `${API_URL}/signup`
        : `${API_URL}/login`

      console.log('Attempting to connect to:', url)
      console.log('Sending data:', { ...formData, password: '[HIDDEN]' })

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

      const res = await fetch(url, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
        signal: controller.signal,
        mode: 'cors'
      })

      clearTimeout(timeoutId)
      console.log('Response status:', res.status)
      
      const data = await res.json()
      console.log('Response data:', data)

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Authentication failed')
      }

      // Backend success
      console.log('Backend authentication successful')
      
      // Handle different response structures
      const userData = data.user || data
      
      if (isSignup) {
        setSuccess('Account created successfully! Welcome to Zenvy!')
        setTimeout(() => {
          dispatch({
            type: 'LOGIN',
            payload: {
              name: userData.name || formData.name,
              email: userData.email || formData.email,
              token: data.token || 'local-token'
            }
          })
          dispatch({ type: 'TOGGLE_LOGIN' })
          setFormData({ email: '', password: '', name: '' })
        }, 2000)
      } else {
        setSuccess('Login successful! Welcome back!')
        setTimeout(() => {
          dispatch({
            type: 'LOGIN',
            payload: {
              name: userData.name || formData.email.split('@')[0],
              email: userData.email || formData.email,
              token: data.token || 'local-token'
            }
          })
          dispatch({ type: 'TOGGLE_LOGIN' })
          setFormData({ email: '', password: '', name: '' })
        }, 1500)
      }
      
    } catch (error) {
      console.error('Backend connection failed:', {
        message: error.message,
        name: error.name,
        url: isSignup ? `${API_URL}/signup` : `${API_URL}/login`
      })
      
      // Check if it's a network error vs server error
      if (error.name === 'AbortError') {
        setError('Connection timeout. Please check if backend server is running.')
        setIsLoading(false)
        return
      }
      
      if (error.message.includes('fetch')) {
        setError('Cannot connect to server. Using offline mode.')
      } else {
        setError(error.message)
        setIsLoading(false)
        return
      }
      
      console.warn('Falling back to local authentication')
      
      // Fallback to local authentication
      if (isSignup) {
        // Simple signup validation
        if (formData.name.length < 2) {
          setError('Name must be at least 2 characters')
          setIsLoading(false)
          return
        }
      }
      
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address')
        setIsLoading(false)
        return
      }
      
      // Password validation
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        setIsLoading(false)
        return
      }

      // Simulate local authentication success
      if (isSignup) {
        setSuccess('Account created successfully! Welcome to Zenvy!')
      } else {
        setSuccess('Login successful! Welcome back!')
      }
      
      setTimeout(() => {
        dispatch({
          type: 'LOGIN',
          payload: {
            name: formData.name || formData.email.split('@')[0],
            email: formData.email,
            isLocal: true
          }
        })
        
        dispatch({ type: 'TOGGLE_LOGIN' })
        setFormData({ email: '', password: '', name: '' })
        setIsLoading(false)
      }, 2000)
      return
    }
    
    setIsLoading(false)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (!state.isLoginOpen) return null

  return (
    <div
      className="modal-overlay"
      onClick={() => dispatch({ type: 'TOGGLE_LOGIN' })}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="close-btn"
          onClick={() => dispatch({ type: 'TOGGLE_LOGIN' })}
        >
          ×
        </button>

        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        {success && (
          <div className="success-message">
            ✅ {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Processing...' : (isSignup ? 'Sign Up' : 'Login')}
          </button>
        </form>

        <p>
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button type="button" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginModal
