import React, { useState } from 'react'
import './Nav.css'
import { IoMenu } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import logo from '../assets/images/bakery4-logo.png'
import {motion} from 'framer-motion'

function Nav() {
  const [a,seta] = useState(true)
  const cartCount = JSON.parse(localStorage.getItem('bakery_cart') || '[]').reduce((total,item)=>total + (item.qty || 1),0)

  function chng(){ seta(!a) }
  function closeMenu(){ seta(true) }

  return (
    <div>
      <nav>
        <ul className='logo-wrap'>
          <li><img src={logo} alt='Backer Shop logo'/></li>
        </ul>
        <ul onClick={chng} className='menu-btn'>
          <li><IoMenu className='icon'/></li>
        </ul>
        <ul className='nav-links'>
          <NavLink className='bar' to={'/'}><li><b>Home</b></li></NavLink>
          <NavLink className='bar' to={'/shop'}><li><b>Shop</b></li></NavLink>
          <NavLink className='bar' to={'/service'}><li><b>Service</b></li></NavLink>
          <NavLink className='bar' to={'/about'}><li><b>About</b></li></NavLink>
          <NavLink className='bar cart-link' to={'/cart'}><li><FaShoppingCart/>  <span>{cartCount}</span></li></NavLink>
        </ul>
        <ul className='login-wrap'>
          <NavLink className='bar2' to={'/login'}><li className='bass'><button>Login</button></li></NavLink>
        </ul>
      </nav>

      <motion.div style={{height:'0px'}} animate={a?{height:'0px'}:{height:'260px'}} className='sidebar'>
        <motion.ul style={{transform:'scale(0)'}} animate={a?{transform:'scale(0)'}:{transform:'scale(1)'}}>
          <NavLink onClick={closeMenu} className='bar1' to={'/'}><li><b>Home</b></li></NavLink>
          <NavLink onClick={closeMenu} className='bar1' to={'/shop'}><li><b>Shop</b></li></NavLink>
          <NavLink onClick={closeMenu} className='bar1' to={'/service'}><li><b>Service</b></li></NavLink>
          <NavLink onClick={closeMenu} className='bar1' to={'/about'}><li><b>About</b></li></NavLink>
          <NavLink onClick={closeMenu} className='bar1' to={'/cart'}><li><b>Cart ({cartCount})</b></li></NavLink>
          <NavLink onClick={closeMenu} className='bar1' to={'/login'}><li><b>Login</b></li></NavLink>
        </motion.ul>
      </motion.div>
    </div>
  )
}

export default Nav
