import React from 'react'
import './Container2.css'
import { MdOutlineCake } from "react-icons/md"
import { LiaCookieSolid } from "react-icons/lia"
import { GiCupcake, GiDonut, GiSandwich } from "react-icons/gi"
import { TbCakeRoll } from "react-icons/tb"
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

import promoCake from '../assets/images/bake8.jpg'
import promoBread from '../assets/images/bake1.jpg'
import promoDonuts from '../assets/images/bake6.jpg'

function Container2() {
  const categories = [
    { icon: MdOutlineCake, label: 'Cakes', tag: 'Artisan' },
    { icon: LiaCookieSolid, label: 'Cookies', tag: 'Handmade' },
    { icon: GiCupcake, label: 'Cupcakes', tag: 'Sweet' },
    { icon: GiDonut, label: 'Donuts', tag: 'Glazed' },
    { icon: GiSandwich, label: 'Breads', tag: 'Sourdough' },
    { icon: TbCakeRoll, label: 'Rolls', tag: 'Special' },
  ]

  const promoCards = [
    {
      img: promoBread,
      badge: 'Artisan Oven',
      title: 'Freshly Baked Breads',
      desc: '100% natural wild yeast, slow-fermented for 24 hours.',
    },
    {
      img: promoCake,
      badge: 'Chef Specials',
      title: 'Decadent Custom Cakes',
      desc: 'Layers of moist sponge, rich ganache & berry toppings.',
    },
    {
      img: promoDonuts,
      badge: 'Morning Delights',
      title: 'Handcrafted Donuts & Buns',
      desc: 'Fluffy golden dough dipped in rich dark chocolate glaze.',
    },
  ]

  return (
    <section className='container2-section'>
      <div className='container2-wrapper'>
        {/* SECTION HEADER */}
        <div className='section-header'>
          <span className='section-tag'>Artisan Categories</span>
          <h2 className='section-title'>Explore Fresh Bakery Creations</h2>
          <p className='section-subtitle'>
            Choose from freshly baked breads, delicate pastries, gourmet cakes, and delicious cookies.
          </p>
        </div>

        {/* CATEGORY ICON PILLS */}
        <div className='category-grid'>
          {categories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <Link to='/shop' key={index} className='category-card'>
                <div className='cat-icon-wrap'>
                  <Icon className='cat-icon' />
                </div>
                <h4 className='cat-name'>{cat.label}</h4>
                <span className='cat-tag'>{cat.tag}</span>
              </Link>
            )
          })}
        </div>

        {/* PROMO FEATURED CARDS */}
        <div className='promo-cards-grid'>
          {promoCards.map((card, idx) => (
            <div key={idx} className='promo-card'>
              <div className='promo-img-wrap'>
                <img src={card.img} alt={card.title} className='promo-img' />
                <span className='promo-badge'>{card.badge}</span>
              </div>
              <div className='promo-body'>
                <h3 className='promo-title'>{card.title}</h3>
                <p className='promo-desc'>{card.desc}</p>
                <Link to='/shop' className='promo-btn'>
                  <span>Order Now</span>
                  <FaArrowRight className='promo-arrow' />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Container2
