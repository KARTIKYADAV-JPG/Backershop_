import React, { useState, useEffect } from 'react'
import './Nav.css'
import { IoMenu, IoClose } from "react-icons/io5"
import { FaShoppingCart, FaHome, FaStore, FaConciergeBell, FaInfoCircle, FaUser } from "react-icons/fa"
import { NavLink, Link } from 'react-router-dom'
import logo from '../assets/images/bakery4-logo.png'
import { motion, AnimatePresence } from 'framer-motion'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  const updateCartCount = () => {
    try {
      const items = JSON.parse(localStorage.getItem('bakery_cart') || '[]')
      const count = items.reduce((total, item) => total + (item.qty || 1), 0)
      setCartCount(count)
    } catch {
      setCartCount(0)
    }
  }

  useEffect(() => {
    updateCartCount()
    window.addEventListener('storage', updateCartCount)
    window.addEventListener('cart-updated', updateCartCount)
    return () => {
      window.removeEventListener('storage', updateCartCount)
      window.removeEventListener('cart-updated', updateCartCount)
    }
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar-container">
      <nav className="navbar-content">
        {/* LOGO */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="logo-badge">
            <img src={logo} alt="Backer Shop" className="logo-img" />
          </div>
          <div className="brand-text">
            <span className="brand-title">Backer Shop</span>
            <span className="brand-sub">Artisan & Sweets</span>
          </div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <ul className="nav-menu">
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span>Shop</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/service" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span>Services</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <span>About Us</span>
            </NavLink>
          </li>
        </ul>

        {/* DESKTOP ACTIONS (CART + LOGIN) */}
        <div className="nav-actions">
          <NavLink to="/cart" className={({ isActive }) => `cart-btn ${isActive ? 'active' : ''}`} aria-label="Shopping Cart">
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>

          <Link to="/login" className="login-btn">
            <FaUser className="login-icon" />
            <span>Login</span>
          </Link>

          {/* MOBILE TOGGLE BUTTON */}
          <button className="mobile-toggle-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
            {isOpen ? <IoClose /> : <IoMenu />}
          </button>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ul className="mobile-nav-list">
              <li>
                <NavLink to="/" onClick={closeMenu} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                  <FaHome /> <span>Home</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/shop" onClick={closeMenu} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                  <FaStore /> <span>Shop</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/service" onClick={closeMenu} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                  <FaConciergeBell /> <span>Services</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                  <FaInfoCircle /> <span>About Us</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/cart" onClick={closeMenu} className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
                  <FaShoppingCart /> <span>Cart ({cartCount})</span>
                </NavLink>
              </li>
              <li className="mobile-login-item">
                <Link to="/login" onClick={closeMenu} className="mobile-login-btn">
                  <FaUser /> <span>Login to Account</span>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Nav
