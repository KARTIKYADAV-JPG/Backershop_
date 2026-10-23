import React from 'react'
import './Container9.css'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaHeart } from "react-icons/fa"
import { Link } from 'react-router-dom'
import logo from '../assets/images/bakery4-logo.png'

function Container9() {
  return (
    <footer className='footer-container'>
      <div className='footer-main'>
        {/* BRAND COLUMN */}
        <div className='footer-col brand-col'>
          <div className='footer-logo-wrap'>
            <img src={logo} alt='Backer Shop' className='footer-logo-img' />
            <div className='footer-brand-title'>
              <h3>Backer Shop</h3>
              <span>Artisan & Sweets</span>
            </div>
          </div>

          <p className='footer-bio'>
            Freshly baked breads, custom cakes, pastries, and cookies made with warm hearts and pure ingredients every day. 
            Taste the sweetness of true artisanal baking.
          </p>

          <div className='social-links'>
            <a href='https://facebook.com' target='_blank' rel='noreferrer' className='social-btn' aria-label='Facebook'>
              <FaFacebookF />
            </a>
            <a href='https://instagram.com' target='_blank' rel='noreferrer' className='social-btn' aria-label='Instagram'>
              <FaInstagram />
            </a>
            <a href='https://twitter.com' target='_blank' rel='noreferrer' className='social-btn' aria-label='Twitter'>
              <FaTwitter />
            </a>
            <a href='https://youtube.com' target='_blank' rel='noreferrer' className='social-btn' aria-label='YouTube'>
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* PRODUCTS COLUMN */}
        <div className='footer-col'>
          <h4 className='footer-heading'>Our Bakery</h4>
          <ul className='footer-nav'>
            <li><Link to='/shop'>Artisan Sourdough</Link></li>
            <li><Link to='/shop'>Custom Celebration Cakes</Link></li>
            <li><Link to='/shop'>French Butter Croissants</Link></li>
            <li><Link to='/shop'>Gourmet Cookies & Brownies</Link></li>
            <li><Link to='/shop'>Glazed Donuts & Buns</Link></li>
            <li><Link to='/shop'>Sweet Cake Rolls</Link></li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div className='footer-col'>
          <h4 className='footer-heading'>Quick Links</h4>
          <ul className='footer-nav'>
            <li><Link to='/'>Home Page</Link></li>
            <li><Link to='/shop'>Browse Shop</Link></li>
            <li><Link to='/service'>Our Services</Link></li>
            <li><Link to='/about'>About Our Bakers</Link></li>
            <li><Link to='/cart'>View Shopping Cart</Link></li>
            <li><Link to='/login'>Customer Account</Link></li>
          </ul>
        </div>

        {/* CONTACT COLUMN */}
        <div className='footer-col contact-col'>
          <h4 className='footer-heading'>Visit Our Bakery</h4>
          <ul className='contact-list'>
            <li>
              <FaMapMarkerAlt className='contact-icon' />
              <span>104 Baker Street, Mumbai, Maharashtra 400001</span>
            </li>
            <li>
              <FaPhoneAlt className='contact-icon' />
              <span>+91 98765 43210</span>
            </li>
            <li>
              <FaEnvelope className='contact-icon' />
              <span>hello@backershop.com</span>
            </li>
            <li>
              <FaClock className='contact-icon' />
              <span>Mon - Sun: 7:00 AM - 10:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className='footer-bottom'>
        <div className='footer-bottom-content'>
          <p>© {new Date().getFullYear()} Backer Shop • All Rights Reserved.</p>
          <p className='made-with'>
            Crafted with <FaHeart className='heart-icon' /> for bakery lovers worldwide.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Container9