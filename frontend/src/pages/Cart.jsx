import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import Container9 from '../components/Container9'
import './Cart.css'
import { Link } from 'react-router-dom'

function Cart() {
  const [cart, setCart] = useState([])

  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem('bakery_cart') || '[]'))
  }, [])

  function saveCart(newCart){
    setCart(newCart)
    localStorage.setItem('bakery_cart', JSON.stringify(newCart))
  }

  function increase(id){
    saveCart(cart.map((item)=> item.id === id ? {...item, qty:item.qty + 1} : item))
  }

  function decrease(id){
    saveCart(cart.map((item)=> item.id === id ? {...item, qty:item.qty - 1} : item).filter((item)=> item.qty > 0))
  }

  function removeItem(id){
    saveCart(cart.filter((item)=> item.id !== id))
  }

  function clearCart(){
    saveCart([])
  }

  const total = cart.reduce((sum,item)=> sum + (item.amount * item.qty), 0)

  return (
    <div>
      <Nav/>
      <main className='cart-page'>
        <section className='cart-hero'>
          <span>Your Bakery Basket</span>
          <h1>Shopping Cart</h1>
          <p>Check your handmade bakery items before placing the order.</p>
        </section>

        {cart.length === 0 ? (
          <section className='empty-cart'>
            <h2>Your cart is empty</h2>
            <p>Add fresh cakes, breads and cookies from shop.</p>
            <Link to='/shop'>Go to Shop</Link>
          </section>
        ) : (
          <section className='cart-wrap'>
            <div className='cart-list'>
              {cart.map((item)=>(
                <article className='cart-item' key={item.id}>
                  <img src={item.img} alt={item.name}/>
                  <div className='cart-info'>
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                    <div className='qty-box'>
                      <button onClick={()=>decrease(item.id)}>-</button>
                      <b>{item.qty}</b>
                      <button onClick={()=>increase(item.id)}>+</button>
                    </div>
                  </div>
                  <div className='cart-price'>
                    <h4>${(item.amount * item.qty).toFixed(2)}</h4>
                    <button onClick={()=>removeItem(item.id)}>Remove</button>
                  </div>
                </article>
              ))}
            </div>

            <aside className='cart-summary'>
              <h2>Order Summary</h2>
              <div><span>Items</span><b>{cart.reduce((t,i)=>t+i.qty,0)}</b></div>
              <div><span>Subtotal</span><b>${total.toFixed(2)}</b></div>
              <div><span>Delivery</span><b>{total > 60 ? 'Free' : '$5.00'}</b></div>
              <hr />
              <div className='grand-total'><span>Total</span><b>${(total + (total > 60 ? 0 : 5)).toFixed(2)}</b></div>
              <button className='checkout-btn'>Checkout</button>
              <button className='clear-btn' onClick={clearCart}>Clear Cart</button>
            </aside>
          </section>
        )}
      </main>
      <Container9/>
    </div>
  )
}
export default Cart
