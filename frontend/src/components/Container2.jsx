import React from 'react'
import './Container2.css'
import { MdOutlineCake } from "react-icons/md";
import { LiaCookieSolid } from "react-icons/lia";
import { GiCupcake } from "react-icons/gi";
import { GiDonut } from "react-icons/gi";
import { GiSandwich } from "react-icons/gi";
import { TbCakeRoll } from "react-icons/tb";

function Container2() {
  return (
    <div className='container2'>
        <div className='main2'>
      <div className='bicon'>
      <MdOutlineCake className='aa' />
      <h4>Cake</h4>
      </div>
      <div className='bicon'>
      <LiaCookieSolid className='aa'/>
      <h4>Cookie</h4>
      </div>
      <div className='bicon'>
      <GiCupcake className='aa'/>
      <h4>Cupcake</h4>
      </div>
      <div className='bicon'>
      <GiDonut className='aa'/>
      <h4>Donut</h4>
      </div>
      <div className='bicon'>
      <GiSandwich className='aa'/>
      <h4>Sandwich</h4>
         </div>
      <div className='bicon'>
      <TbCakeRoll className='aa'/>
      <h4>CakeRoll</h4>
         </div>
      </div>
    <div className='main3'>
        <div className='card'>
          <div className='card1'>
            <img src='https://i.pinimg.com/736x/e5/3f/fc/e53ffccc9c6bcfe10ee6b5027b788193.jpg'/>
            </div>
            <div className='card2'>
            <p><b>Food Shop</b></p>
            <p>Fresh bread backer Shop</p>
            <button>Shop Now</button>
            </div>
        </div>
        <div className='card'>
          <div className='card1'>
            <img src='https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAyL2FuZ3VzdGVvd19maWxtX3Bob3RvX29mX2FfYmFndWV0dGVfX3dhbGxwYXBlcl9waG90b2dyYXBoeV9maWxtX18zMGNmOTU5My00MmNiLTRmOTktOTUyNC0zY2IwOTkxZmNkODBfMS5qcGc.jpg'/>
            </div>
            <div className='card2'>
            <p><b>Food Shop</b></p>
            <p>100% fresh & hand made</p>
            <button>Shop Now</button>
            </div>
        </div>
        <div className='card'>
          <div className='card1'>
            <img src='https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAyL2FuZ3VzdGVvd19maWxtX3Bob3RvX29mX2FfYmFndWV0dGVfX3dhbGxwYXBlcl9waG90b2dyYXBoeV9maWxtX18zMGNmOTU5My00MmNiLTRmOTktOTUyNC0zY2IwOTkxZmNkODBfMS5qcGc.jpg'/>
            </div>
            <div className='card2'>
            <p><b>Food shop</b></p>
            <p>Bread & sweet backer skop</p>
            <button>Shop Now</button>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Container2
