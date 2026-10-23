import React from 'react'
import './Container.css'
import Nav from './Nav'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaStar, FaAward, FaFire } from 'react-icons/fa'

function Container() {
  return (
    <div className='mainpage'>
      <Nav />
      <section className='hero-section'>
        <div className='hero-overlay'></div>
        <div className='hero-container'>
          <div className='hero-content-card'>
            <div className='hero-badge'>
              <FaFire className='badge-fire-icon' />
              <span>Freshly Baked Every Morning</span>
            </div>

            <h1 className='hero-title'>
              Handcrafted <span className='title-accent'>Bakery</span> & Sweet Delights
            </h1>

            <p className='hero-desc'>
              Experience the aroma of authentic artisan sourdough, decadent cakes, 
              flaky croissants, and handcrafted cookies made from scratch with pure butter and love.
            </p>

            <div className='hero-actions'>
              <Link to='/shop' className='btn-hero-primary'>
                <span>Explore Shop</span>
                <FaArrowRight className='btn-arrow' />
              </Link>
              <Link to='/about' className='btn-hero-secondary'>
                <span>Our Story</span>
              </Link>
            </div>

            <div className='hero-stats'>
              <div className='stat-item'>
                <div className='stat-stars'>
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
                <span className='stat-label'><strong>4.9 / 5</strong> (1,200+ Reviews)</span>
              </div>
              <div className='stat-divider'></div>
              <div className='stat-item'>
                <FaAward className='stat-award-icon' />
                <span className='stat-label'><strong>100%</strong> Fresh Ingredients</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Container
