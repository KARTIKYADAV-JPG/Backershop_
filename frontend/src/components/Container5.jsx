import React from 'react'
import './Container5.css'
import { FaTruck } from "react-icons/fa";
import { FaDollarSign } from "react-icons/fa";
import { FaHeadphonesAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";

function Container5() {
  return (
    <div className='container5'>
      <div className='main'>
        <div className='main2'>
      <FaTruck />
      </div>
      <div className='main3'>
      <h4>Free Delivery</h4>
      <p>Free shopping for over $150</p>
      </div>
      </div>
      <div className='main'>
        <div className='main2'>
      <FaDollarSign />
      </div>
      <div className='main3'>
      <h4>Return & refund</h4>
      <p>Free shopping for over $150</p>
      </div>
      </div>
      <div className='main'>
        <div className='main2'>
      <FaHeadphonesAlt />
      </div>
      <div className='main3'>
      <h4>Quality Support</h4>
      <p>Free shopping for over $150</p>
      </div>
      </div>
      <div className='main'>
        <div className='main2'>
      <MdOutlineMailOutline />
      </div>
      <div className='main3'>
      <h4>Join New</h4>
      <p>Free shopping for over $150</p>
      </div>
      </div>
    </div>
  )
}

export default Container5
