import React from 'react'
import './Container4.css'
import { FaShippingFast, FaTag } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Container4() {
  return (
    <section className='container4-banner'>
      <div className='banner-card'>
        <div className='banner-left'>
          <div className='banner-icon-badge'>
            <FaShippingFast className='banner-icon' />
          </div>
          <div className='banner-text'>
            <div className='banner-tag'>
              <FaTag className='tag-icon' />
              <span>Limited Time Offer</span>
            </div>
            <h3 className='banner-heading'>Free Delivery On All Orders Over $60</h3>
            <p className='banner-sub'>Fresh from our artisan oven straight to your doorstep within 45 minutes.</p>
          </div>
        </div>

        <div className='banner-right'>
          <Link to='/shop' className='banner-cta'>
            Claim Free Delivery
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Container4
