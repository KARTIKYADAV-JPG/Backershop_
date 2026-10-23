import React, { useState } from 'react'
import Nav from '../components/Nav'
import Container9 from '../components/Container9'
import './Orderonline.css'
import axios from 'axios'
import { FaUser, FaEnvelope, FaLock, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'

function Orderonline() {
  const [data, setData] = useState({ user: '', email: '', password: '' })
  const [msg, setMsg] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMsg('')
    setIsError(false)
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:1000/login', data)
      setMsg(response.data.message || 'Account saved successfully!')
      setIsError(false)
      alert(response.data.message || 'Account saved successfully!')
      setData({ user: '', email: '', password: '' })
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Backend server is not running on port 1000. Please start your Node server.'
      setMsg(errorMsg)
      setIsError(true)
      alert(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-page-wrapper'>
      <Nav />
      <main className='auth-main-section'>
        <div className='auth-backdrop-overlay'></div>
        <div className='auth-content-container'>
          {/* LEFT STORY TEXT */}
          <div className='auth-info-column'>
            <span className='auth-badge'>Member Perks</span>
            <h1 className='auth-hero-title'>
              Welcome to <span className='gold-accent'>Backer Shop</span>
            </h1>
            <p className='auth-hero-desc'>
              Sign in to unlock exclusive daily discounts, order custom celebration cakes, 
              track doorstep deliveries, and save your favourite artisan bakery items.
            </p>

            <div className='auth-perks-list'>
              <div className='auth-perk'>
                <span className='perk-bullet'>✨</span>
                <span>Get 20% off with promo code <strong>SWEET20</strong></span>
              </div>
              <div className='auth-perk'>
                <span className='perk-bullet'>🥐</span>
                <span>Priority morning baking for member orders</span>
              </div>
              <div className='auth-perk'>
                <span className='perk-bullet'>🎂</span>
                <span>Free consultation with our master pastry designers</span>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN CARD */}
          <div className='auth-form-card'>
            <div className='form-header'>
              <h2 className='form-title'>Sign In</h2>
              <p className='form-sub'>Enter your details to access your sweet account</p>
            </div>

            <form onSubmit={handleSubmit} className='login-form-body'>
              <div className='form-field-group'>
                <label className='form-label'>Username</label>
                <div className='form-input-wrap'>
                  <FaUser className='field-icon' />
                  <input
                    value={data.user}
                    onChange={handleChange}
                    name='user'
                    type='text'
                    placeholder='e.g. JohnBaker'
                    required
                  />
                </div>
              </div>

              <div className='form-field-group'>
                <label className='form-label'>Email Address</label>
                <div className='form-input-wrap'>
                  <FaEnvelope className='field-icon' />
                  <input
                    value={data.email}
                    onChange={handleChange}
                    name='email'
                    type='email'
                    placeholder='name@example.com'
                    required
                  />
                </div>
              </div>

              <div className='form-field-group'>
                <label className='form-label'>Password</label>
                <div className='form-input-wrap'>
                  <FaLock className='field-icon' />
                  <input
                    value={data.password}
                    onChange={handleChange}
                    name='password'
                    type='password'
                    placeholder='••••••••'
                    required
                  />
                </div>
              </div>

              <button type='submit' className='submit-login-btn' disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In to Account'}
              </button>

              {msg && (
                <div className={`auth-msg-toast ${isError ? 'error-msg' : 'success-msg'}`}>
                  {isError ? <FaExclamationCircle /> : <FaCheckCircle />}
                  <span>{msg}</span>
                </div>
              )}

              <div className='form-links-footer'>
                <button type='button' className='link-btn' onClick={() => alert('Password reset link sent to registered email!')}>
                  Forgot Password?
                </button>
                <span className='dot-sep'>•</span>
                <span className='signup-prompt'>
                  New customer? <strong onClick={() => alert('Enter your details and click submit to create account!')}>Sign up now</strong>
                </span>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Container9 />
    </div>
  )
}

export default Orderonline
