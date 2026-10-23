import React from 'react'
import './Container5.css'
import { FaTruck, FaShieldAlt, FaHeadphonesAlt } from "react-icons/fa"
import { MdCake } from "react-icons/md"

function Container5() {
  const features = [
    {
      icon: FaTruck,
      title: 'Free Express Delivery',
      desc: 'Warm & fresh to your door for orders over $60.',
    },
    {
      icon: MdCake,
      title: 'Baked Fresh Daily',
      desc: 'Small batches prepared every dawn from scratch.',
    },
    {
      icon: FaShieldAlt,
      title: 'Quality Guarantee',
      desc: 'Pure butter, natural flour & zero preservatives.',
    },
    {
      icon: FaHeadphonesAlt,
      title: 'Dedicated Support',
      desc: 'Direct consultation for party and wedding orders.',
    },
  ]

  return (
    <section className='container5-section'>
      <div className='container5-grid'>
        {features.map((feat, index) => {
          const Icon = feat.icon
          return (
            <div className='feature-card' key={index}>
              <div className='feature-icon-wrap'>
                <Icon className='feature-icon' />
              </div>
              <div className='feature-info'>
                <h4 className='feature-title'>{feat.title}</h4>
                <p className='feature-desc'>{feat.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Container5
