import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import SearchBar from './SearchBar'
import './Header.css'

const Header = () => {
  const [isSticky, setIsSticky] = useState(false)
  const location = useLocation()
  const { state, dispatch } = useApp()

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <header className={`header ${isSticky ? 'sticky' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="logo">
            <h2>Zenvy</h2>
          </Link>
          
          <ul className="nav-menu">
            <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
            <li><Link to="/shop" className={isActive('/shop') ? 'active' : ''}>Shop</Link></li>
            <li><Link to="/blog" className={isActive('/blog') ? 'active' : ''}>Blog</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
          </ul>

          <div className="nav-icons">
            <SearchBar />
            <button className="icon-btn cart-btn" onClick={() => dispatch({ type: 'TOGGLE_CART' })}>
              🛒 {state.cart.length > 0 && <span className="badge">{state.cart.length}</span>}
            </button>
            <button className="icon-btn wishlist-btn" onClick={() => dispatch({ type: 'TOGGLE_WISHLIST' })}>
              ❤️ {state.wishlist.length > 0 && <span className="badge">{state.wishlist.length}</span>}
            </button>
            <button className="icon-btn" onClick={() => state.user ? dispatch({ type: 'LOGOUT' }) : dispatch({ type: 'TOGGLE_LOGIN' })}>
              {state.user ? '👋' : '👤'}
            </button>
            {state.user && <span className="user-name">Hi, {state.user.name}</span>}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header