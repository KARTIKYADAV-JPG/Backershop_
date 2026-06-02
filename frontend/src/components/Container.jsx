import React from 'react'
import './Container.css'
import Nav from './Nav'

function Container() {
  return (
    <div className='mainpage'>
    <div className='container'>
    <Nav/>
        <div className='main'>
            <div className='main1'>
      <h2>Summer Vege Sale</h2>
      <h1>Handmade <br/> bakery shop</h1>
      <button className='btn1'>shop Now</button>
      </div>
      </div>
    </div>
    </div>
  )
}

export default Container
