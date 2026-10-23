import React, { useState } from 'react'
import './Shopdetail.css'
import Nav from '../components/Nav'
import { MdOutlineStar } from "react-icons/md"
import { useParams, Link } from 'react-router-dom'
import z from '../data/Data'
import Container9 from '../components/Container9'
import { FaShoppingCart, FaArrowLeft, FaShieldAlt, FaTruck, FaClock } from 'react-icons/fa'

function Shopdetail() {
  const { abc } = useParams()
  const [qty, setQty] = useState(1)
  const product = z.find((f) => String(f.id) === abc || f.name === abc)

  if (!product) {
    return (
      <div className='shopdetail-wrap'>
        <Nav />
        <div className='not-found-product'>
          <h2>Product Not Found</h2>
          <p>We couldn't find the bakery treat you were looking for.</p>
          <Link to='/shop' className='btn-back-shop'>
            <FaArrowLeft /> <span>Back to Bakery Shop</span>
          </Link>
        </div>
        <Container9 />
      </div>
    )
  }

  function handleAddToCart() {
    const cart = JSON.parse(localStorage.getItem('bakery_cart') || '[]')
    const oldProduct = cart.find((item) => item.id === product.id)
    if (oldProduct) {
      oldProduct.qty += qty
    } else {
      cart.push({ ...product, qty: qty })
    }
    localStorage.setItem('bakery_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('storage'))
    window.dispatchEvent(new Event('cart-updated'))
    alert(`${qty}x ${product.name} added to your cart!`)
  }

  return (
    <div className='shopdetail-wrap'>
      <Nav />
      <main className='shopdetail-main'>
        <div className='detail-container'>
          {/* BREADCRUMB */}
          <nav className='detail-breadcrumb'>
            <Link to='/'>Home</Link>
            <span>/</span>
            <Link to='/shop'>Shop</Link>
            <span>/</span>
            <span className='current-crumb'>{product.name}</span>
          </nav>

          <div className='detail-split-card'>
            {/* PRODUCT PHOTO */}
            <div className='detail-image-box'>
              <img src={product.img} alt={product.name} className='detail-hero-img' />
              <span className='detail-category-badge'>{product.category}</span>
            </div>

            {/* PRODUCT INFO */}
            <div className='detail-info-box'>
              <span className='detail-cat-tag'>{product.category}</span>
              <h1 className='detail-title'>{product.name}</h1>

              <div className='detail-rating-row'>
                <div className='stars'>
                  <MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar />
                </div>
                <span className='rating-score'>5.0 (85 Customer Reviews)</span>
              </div>

              <div className='detail-price-box'>
                <span className='price-value'>{product.price}</span>
                <span className='price-tax-note'>Includes all local bakery taxes</span>
              </div>

              <p className='detail-desc'>
                Handcrafted daily by our master bakers with wild yeast fermentation, 
                pure French butter, and premium natural ingredients. Soft crumb, golden crust, 
                and delicate sweetness in every single bite.
              </p>

              {/* QUANTITY & ACTIONS */}
              <div className='detail-cart-row'>
                <div className='detail-qty-picker'>
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label='Decrease'>-</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label='Increase'>+</button>
                </div>

                <button onClick={handleAddToCart} className='btn-detail-add-cart'>
                  <FaShoppingCart /> <span>Add to Cart</span>
                </button>

                <Link to='/cart' className='btn-detail-go-cart'>
                  View Cart
                </Link>
              </div>

              {/* PERKS ROW */}
              <div className='detail-perks-row'>
                <div className='perk-item'>
                  <FaClock className='perk-icon' />
                  <span>Baked fresh this morning</span>
                </div>
                <div className='perk-item'>
                  <FaTruck className='perk-icon' />
                  <span>Express local delivery</span>
                </div>
                <div className='perk-item'>
                  <FaShieldAlt className='perk-icon' />
                  <span>100% Quality guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Container9 />
    </div>
  )
}

export default Shopdetail
