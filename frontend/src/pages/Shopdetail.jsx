import React from 'react'
import './Shopdetail.css'
import Nav from '../components/Nav'
import { MdOutlineStar } from "react-icons/md";
import { useParams, Link } from 'react-router-dom';
import z from '../data/Data';
import Container9 from '../components/Container9';

function Shopdetail() {
  const { abc } = useParams()
  const e = z.find((f) => String(f.id) === abc || f.name === abc)

  if(!e){
    return <div><Nav/><div className='not-found-product'><h1>Product not found</h1><Link to='/shop'>Back to Shop</Link></div><Container9/></div>
  }

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('bakery_cart') || '[]')
    const oldProduct = cart.find((item)=> item.id === e.id)
    if(oldProduct){ oldProduct.qty += 1 } else { cart.push({...e, qty:1}) }
    localStorage.setItem('bakery_cart', JSON.stringify(cart))
    alert(`${e.name} added to cart`)
  }

  return (
    <div>
      <Nav/>
      <div className='shopdetail'>
        <div className='main'>
          <div className='main1'>
            <img src={e.img} alt={e.name}/>
          </div>
          <div className='main2'>
            <span>{e.category}</span>
            <h1>{e.name}</h1>
            <p><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /><MdOutlineStar /></p>
            <p>Fresh handmade bakery product prepared with quality ingredients, soft texture and rich taste. Perfect for tea time, parties and daily cravings.</p>
            <h4>Price - {e.price}</h4>
            <div className='detail-actions'>
              <button onClick={addToCart}>Add to Cart</button>
              <Link to='/cart'>Go to Cart</Link>
            </div>
          </div>
        </div>
      </div>
      <Container9/>
    </div>
  )
}
export default Shopdetail
