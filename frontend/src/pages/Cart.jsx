import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import Container9 from '../components/Container9'
import './Cart.css'
import { Link } from 'react-router-dom'
import { FaTrash, FaShoppingBag, FaArrowLeft, FaShieldAlt, FaTruck } from 'react-icons/fa'

function Cart() {
  const [cart, setCart] = useState([])

  const loadCart = () => {
    try {
      setCart(JSON.parse(localStorage.getItem('bakery_cart') || '[]'))
    } catch {
      setCart([])
    }
  }

  useEffect(() => {
    loadCart()
    window.addEventListener('storage', loadCart)
    return () => window.removeEventListener('storage', loadCart)
  }, [])

  function saveCart(newCart) {
    setCart(newCart)
    localStorage.setItem('bakery_cart', JSON.stringify(newCart))
    window.dispatchEvent(new Event('storage'))
    window.dispatchEvent(new Event('cart-updated'))
  }

  function increase(id) {
    saveCart(cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)))
  }

  function decrease(id) {
    saveCart(
      cart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    )
  }

  function removeItem(id) {
    saveCart(cart.filter((item) => item.id !== id))
  }

  function clearCart() {
    if (window.confirm('Are you sure you want to clear your shopping cart?')) {
      saveCart([])
    }
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.amount * item.qty), 0)
  const isFreeDelivery = subtotal >= 60 || subtotal === 0
  const deliveryFee = isFreeDelivery ? 0 : 5.0
  const grandTotal = subtotal + deliveryFee

  return (
    <div className='cart-page-wrap'>
      <Nav />
      <main className='cart-page-main'>
        {/* HERO */}
        <section className='cart-hero-header'>
          <span className='cart-eyebrow'>Your Sweet Basket</span>
          <h1 className='cart-heading'>Shopping Cart</h1>
          <p className='cart-sub'>Review your freshly selected artisan bakery treats before checkout.</p>
        </section>

        {cart.length === 0 ? (
          <section className='empty-cart-card'>
            <div className='empty-icon-wrap'>
              <FaShoppingBag className='empty-icon' />
            </div>
            <h2>Your bakery basket is empty</h2>
            <p>You haven't added any fresh sourdough, cakes, or cookies yet.</p>
            <Link to='/shop' className='btn-back-shop'>
              <FaArrowLeft /> <span>Explore Our Bakery</span>
            </Link>
          </section>
        ) : (
          <section className='cart-grid-container'>
            {/* CART ITEMS LIST */}
            <div className='cart-items-column'>
              <div className='cart-column-header'>
                <h3>Bakery Items ({cart.reduce((t, i) => t + i.qty, 0)})</h3>
                <button onClick={clearCart} className='clear-all-btn'>
                  <FaTrash className='trash-icon' /> <span>Clear Cart</span>
                </button>
              </div>

              <div className='cart-cards-list'>
                {cart.map((item) => (
                  <article className='cart-item-card' key={item.id}>
                    <img src={item.img} alt={item.name} className='cart-item-img' />
                    <div className='cart-item-details'>
                      <span className='cart-item-cat'>{item.category}</span>
                      <h4 className='cart-item-name'>{item.name}</h4>
                      <p className='cart-item-unit-price'>{item.price} each</p>

                      <div className='cart-qty-stepper'>
                        <button onClick={() => decrease(item.id)} aria-label='Decrease quantity'>
                          -
                        </button>
                        <span className='qty-value'>{item.qty}</span>
                        <button onClick={() => increase(item.id)} aria-label='Increase quantity'>
                          +
                        </button>
                      </div>
                    </div>

                    <div className='cart-item-price-col'>
                      <span className='item-total-price'>
                        ${(item.amount * item.qty).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className='remove-item-btn'
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <FaTrash /> <span>Remove</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className='cart-delivery-alert'>
                <FaTruck className='truck-icon' />
                <span>
                  {isFreeDelivery
                    ? '🎉 You unlocked FREE delivery on this order!'
                    : `Add $${(60 - subtotal).toFixed(2)} more of fresh treats to get FREE delivery!`}
                </span>
              </div>
            </div>

            {/* SUMMARY ASIDE */}
            <aside className='cart-summary-column'>
              <div className='summary-card'>
                <h3 className='summary-title'>Order Summary</h3>

                <div className='summary-row'>
                  <span>Items Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <div className='summary-row'>
                  <span>Estimated Delivery</span>
                  <strong>{isFreeDelivery ? <span className='free-badge'>FREE</span> : '$5.00'}</strong>
                </div>

                <div className='summary-row'>
                  <span>Packaging & Fresh Seal</span>
                  <strong className='free-badge'>FREE</strong>
                </div>

                <div className='summary-divider'></div>

                <div className='summary-row grand-total-row'>
                  <span>Total Amount</span>
                  <span className='grand-total-amount'>${grandTotal.toFixed(2)}</span>
                </div>

                <button
                  className='checkout-cta-btn'
                  onClick={() => alert('Checkout demo successful! Order placed with love ❤️')}
                >
                  Proceed to Checkout
                </button>

                <div className='trust-guarantee'>
                  <FaShieldAlt className='shield-icon' />
                  <span>Secure 256-bit encrypted checkout</span>
                </div>
              </div>
            </aside>
          </section>
        )}
      </main>
      <Container9 />
    </div>
  )
}

export default Cart
