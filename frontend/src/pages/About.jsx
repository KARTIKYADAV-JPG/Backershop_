import React from 'react'
import './About.css'
import Nav from '../components/Nav'
import aboutImg from '../assets/images/about-us.jpg'
import chefOne from '../assets/images/team-1-300x300.jpg'
import chefTwo from '../assets/images/team-2-300x300.jpg'
import chefThree from '../assets/images/team-3-300x300.jpg'
import Container9 from '../components/Container9'

function About() {
  return (
    <div>
      <Nav />
      <main className='about-page'>
        <section className='about-hero'>
          <span className='eyebrow'>Fresh • Handmade • Local</span>
          <h1>About Backer Shop</h1>
          <p>We bake every cake, bread, pastry and cookie with warm hands, premium ingredients and a little extra love.</p>
        </section>

        <section className='about-story'>
          <div className='about-image-wrap'>
            <img src={aboutImg} alt='Baker preparing handmade bakery items' />
            <div className='experience-card'>
              <strong>10+</strong>
              <span>Years of baking happiness</span>
            </div>
          </div>

          <div className='about-content'>
            <span className='section-tag'>Our Story</span>
            <h2>Handmade bakery items made fresh for every celebration.</h2>
            <p>
              Backer Shop started with a simple idea: make bakery products that feel homemade,
              look beautiful and taste unforgettable. From soft breads to rich cakes, every item is
              prepared in small batches so you get fresh flavour in every bite.
            </p>
            <p>
              We focus on quality ingredients, clean preparation and friendly service. Whether you
              need a birthday cake, tea-time pastry or fresh bread for your family, we are here to
              make your day sweeter.
            </p>

            <div className='about-features'>
              <div>
                <h3>Fresh Daily</h3>
                <p>Baked in small batches for better taste.</p>
              </div>
              <div>
                <h3>Custom Orders</h3>
                <p>Cakes and bakery boxes for special moments.</p>
              </div>
              <div>
                <h3>Premium Taste</h3>
                <p>Soft, rich and beautifully finished products.</p>
              </div>
            </div>
          </div>
        </section>

        <section className='about-team'>
          <span className='section-tag'>Meet Our Bakers</span>
          <h2>People behind every perfect bite</h2>
          <div className='team-grid'>
            <article>
              <img src={chefOne} alt='Head baker' />
              <h3>Adam Smith</h3>
              <p>Head Baker</p>
            </article>
            <article>
              <img src={chefTwo} alt='Cake designer' />
              <h3>Sophia Brown</h3>
              <p>Cake Designer</p>
            </article>
            <article>
              <img src={chefThree} alt='Pastry chef' />
              <h3>James Wilson</h3>
              <p>Pastry Chef</p>
            </article>
          </div>
        </section>
      </main>

      <Container9/>
    </div>
  )
}

export default About
