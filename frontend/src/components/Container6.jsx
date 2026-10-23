import React from 'react'
import './Container6.css'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import avatar1 from '../assets/images/testimonial-3-300x300.jpg'
import avatar2 from '../assets/images/team-2-300x300.jpg'

function Container6() {
  const reviews = [
    {
      avatar: avatar1,
      name: 'Eleanor Vance',
      role: 'Verified Customer',
      stars: 5,
      title: 'The Best Sourdough in Town!',
      review: 'Backer Shop has completely changed our Sunday breakfast routine. The sourdough crust is crisp, the crumb is light and airy, and the chocolate croissants are out of this world. Highly recommended!',
    },
    {
      avatar: avatar2,
      name: 'Sophia Martinez',
      role: 'Wedding & Event Planner',
      stars: 5,
      title: 'Stunning Custom Cakes & Flavours',
      review: 'We ordered a 3-tier custom berry celebration cake for our family anniversary. Not only was it visually breathtaking, but the fresh cream and sponge melted in our mouths. Everyone was asking for seconds!',
    },
  ]

  return (
    <section className='container6-section'>
      <div className='container6-wrapper'>
        <div className='section-header'>
          <span className='section-tag'>Love From Our Foodies</span>
          <h2 className='section-title'>What Our Customers Say</h2>
          <p className='section-subtitle'>
            Every loaf, pastry, and dessert is baked to bring a smile to our wonderful community.
          </p>
        </div>

        <div className='reviews-grid'>
          {reviews.map((rev, idx) => (
            <div key={idx} className='review-card'>
              <div className='quote-icon-wrap'>
                <FaQuoteLeft className='quote-icon' />
              </div>
              <div className='review-stars'>
                {[...Array(rev.stars)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <h3 className='review-headline'>"{rev.title}"</h3>
              <p className='review-body'>{rev.review}</p>
              <div className='reviewer-info'>
                <img src={rev.avatar} alt={rev.name} className='reviewer-img' />
                <div>
                  <h4 className='reviewer-name'>{rev.name}</h4>
                  <span className='reviewer-role'>{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Container6
