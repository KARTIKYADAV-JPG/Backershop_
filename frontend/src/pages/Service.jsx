import React from 'react'
import './Service.css'
import Container9 from '../components/Container9'
import Nav from '../components/Nav'
import about from '../assets/images/about-us.jpg'
import video from '../assets/images/video-img.jpg'
import cake from '../assets/images/cake.png'
import pastry from '../assets/images/pastery.png'
import coffee from '../assets/images/coffee1.jpg'

function Service() {
  return (
    <div className='service'>
      <Nav />
      <main className='service-page'>
        <section className='service-hero'>
          <span className='eyebrow'>Our Services</span>
          <h1>Fresh bakery services for every sweet moment</h1>
          <p>Order handmade cakes, pastries, breads and bakery boxes prepared with fresh ingredients and beautiful finishing.</p>
        </section>

        <section className='service-intro'>
          <div className='service-photo'>
            <img src={about} alt='Fresh handmade bakery preparation' />
          </div>
          <div className='service-text'>
            <span className='section-tag'>What We Do</span>
            <h2>We make your celebrations tasty, fresh and memorable.</h2>
            <p>
              From daily bakery products to custom celebration cakes, Backer Shop gives you fresh taste,
              clean preparation and fast service. Every product is made with care so your order feels special.
            </p>
            <div className='service-points'>
              <div><b>01</b><span>Fresh daily baking</span></div>
              <div><b>02</b><span>Custom cake design</span></div>
              <div><b>03</b><span>Party and gift bakery boxes</span></div>
            </div>
          </div>
        </section>

        <section className='service-cards-section'>
          <span className='section-tag'>Popular Services</span>
          <h2>Choose your favourite bakery service</h2>
          <div className='service-cards'>
            <article>
              <img src={cake} alt='Cake icon' />
              <h3>Custom Cakes</h3>
              <p>Birthday, anniversary and designer cakes with soft sponge and premium cream.</p>
            </article>
            <article>
              <img src={pastry} alt='Pastry icon' />
              <h3>Pastries & Desserts</h3>
              <p>Fresh pastries, cupcakes, cookies and sweet treats for every mood.</p>
            </article>
            <article>
              <img src={coffee} alt='Coffee with bakery items' />
              <h3>Café Orders</h3>
              <p>Tea-time snacks, coffee pairings and bakery platters for family and friends.</p>
            </article>
          </div>
        </section>

        <section className='service-quality'>
          <div className='quality-list'>
            <div>
              <h3>Premium Ingredients</h3>
              <p>We use fresh cream, quality flour, chocolate and seasonal flavours.</p>
            </div>
            <div>
              <h3>Same-Day Freshness</h3>
              <p>Products are baked in small batches to keep the taste soft and fresh.</p>
            </div>
            <div>
              <h3>Beautiful Packing</h3>
              <p>Safe, neat and gift-ready packing for online and takeaway orders.</p>
            </div>
          </div>
          <div className='quality-image'>
            <img src={video} alt='Bakery display and handmade products' />
          </div>
        </section>

        <Container9 />
      </main>
    </div>
  )
}

export default Service
