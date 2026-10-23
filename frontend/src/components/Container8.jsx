import React, { useState } from 'react'
import './Container8.css'
import { FaEnvelope, FaGift, FaCheckCircle } from 'react-icons/fa'

function Container8() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim() && email.includes('@')) {
      setSubscribed(true)
      setTimeout(() => {
        setEmail('')
        setSubscribed(false)
      }, 4000)
    }
  }

  return (
    <section className='container8-section'>
      <div className='newsletter-card'>
        <div className='newsletter-content'>
          <div className='newsletter-left'>
            <div className='newsletter-badge'>
              <FaGift className='gift-icon' />
              <span>Special Offer</span>
            </div>
            <h3 className='newsletter-title'>Get 20% Off Your First Bakery Order</h3>
            <p className='newsletter-desc'>
              Subscribe to our sweet newsletter for secret weekend recipes, flash discounts, and new cake releases.
            </p>
          </div>

          <div className='newsletter-right'>
            {subscribed ? (
              <div className='subscribe-success'>
                <FaCheckCircle className='success-icon' />
                <span>Thank you! Your 20% coupon code: <strong>SWEET20</strong></span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className='subscribe-form'>
                <div className='input-wrapper'>
                  <FaEnvelope className='input-icon' />
                  <input
                    type='email'
                    placeholder='Enter your email address...'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className='newsletter-input'
                  />
                </div>
                <button type='submit' className='subscribe-btn'>
                  Subscribe
                </button>
              </form>
            )}
            <span className='privacy-note'>No spam ever. Unsubscribe at any time.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Container8
