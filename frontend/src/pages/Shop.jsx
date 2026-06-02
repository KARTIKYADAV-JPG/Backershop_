import React, { useState } from 'react'
import Nav from '../components/Nav'
import './Shop.css'
import z from '../data/Data'
import Container9 from '../components/Container9'
import { NavLink } from 'react-router-dom'

function Shop() {
  const [search, setSearch] = useState('')
  const filtered = z.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()))

  function addToCart(product, event){
    event.preventDefault()
    const cart = JSON.parse(localStorage.getItem('bakery_cart') || '[]')
    const oldProduct = cart.find((item)=> item.id === product.id)
    if(oldProduct){ oldProduct.qty += 1 } else { cart.push({...product, qty:1}) }
    localStorage.setItem('bakery_cart', JSON.stringify(cart))
    alert(`${product.name} added to cart`)
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <div>
      <div className='bakery'>
        <Nav/>
        <section className='shop-hero'>
          <span>Fresh Bakery Products</span>
          <h1>Order Handmade Bakery Items</h1>
          <p>Choose fresh breads, cakes, cookies and sweet desserts made with love.</p>
          <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search cake, bread, cookie...'/>
        </section>
        <div className='main'>
          <div className='main1'>
            {filtered.map((data)=>{
              return(
                <NavLink className='nl' to={`/shop/detail/${data.id}`} key={data.id}>
                  <div className='main4'>
                    <div className='main5'>
                      <img src={data.img} alt={data.name}/>
                    </div>
                    <div className='main6'>
                      <span>{data.category}</span>
                      <p><b>{data.name}</b></p>
                      <p><b>{data.price}</b></p>
                      <div className='btn-row'>
                        <button>View Detail</button>
                        <button onClick={(e)=>addToCart(data,e)}>Add Cart</button>
                      </div>
                    </div>
                  </div>
                </NavLink>
              )
            })}
          </div>
        </div>
      </div>
      <Container9/>
    </div>
  )
}
export default Shop
