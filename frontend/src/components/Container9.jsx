import React from 'react'
import './Container9.css'

import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { CiYoutube } from "react-icons/ci";

function Container9() {
  return (
    <footer className='container9'>

      <div className='main'>

        {/* BOX 1 */}
        <div className='box'>
          <h3>Backer Shop</h3>

          <h5>
            Freshly baked cakes, pastries, cookies and breads made with
            love every day. Taste the sweetness of handmade bakery items
            only at Backer Shop.
          </h5>

          <div className='ic'>

            <div className='icons'>
              <FaFacebookF className='vv'/>
            </div>

            <div className='icons1'>
              <FaInstagram className='vv'/>
            </div>

            <div className='icons2'>
              <CiTwitter className='vv'/>
            </div>

            <div className='icons3'>
              <CiYoutube className='vv'/>
            </div>

          </div>
        </div>

        {/* BOX 2 */}
        <div className='box1'>
          <h3>Our Products</h3>

          <p>Cake</p>
          <p>Cookies</p>
          <p>CupCakes</p>
          <p>CakeRoll</p>
          <p>Donuts</p>
        </div>

        {/* BOX 3 */}
        <div className='box2'>
          <h3>Quick Links</h3>

          <p>Home</p>
          <p>About Us</p>
          <p>Shop</p>
          <p>Our Bakers</p>
          <p>Customer Reviews</p>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
        </div>

        {/* BOX 4 */}
        <div className='box3'>
          <h3>Contact Us</h3>

          <p>📍 Mumbai, India</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 backershop@gmail.com</p>
          <p>🕒 Open: 8AM - 10PM</p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className='footer-bottom'>
        <p>
          © 2026 Backer Shop | All Rights Reserved
        </p>
      </div>

    </footer>
  )
}

export default Container9