import React from 'react'
import './Container7.css'
import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa'

import newsImg1 from '../assets/images/about-us.jpg'
import newsImg2 from '../assets/images/video-img.jpg'
import newsImg3 from '../assets/images/bake3.jpg'

function Container7() {
  const articles = [
    {
      img: newsImg1,
      date: 'Oct 18, 2026',
      author: 'Baker Adam',
      category: 'Baking Tips',
      title: 'The Art of 36-Hour Sourdough Fermentation',
      desc: 'Discover how patience, natural wild levain, and slow cold-proofing produce an open, airy crumb and deeply golden crust.',
    },
    {
      img: newsImg2,
      date: 'Oct 14, 2026',
      author: 'Sophia Brown',
      category: 'Behind The Scenes',
      title: 'A Morning Inside Our Artisan Bakery Kitchen',
      desc: 'Step into the bakery at 4:00 AM as our team dusts fresh flour, heats the stone decks, and shapes hundreds of warm loaves.',
    },
    {
      img: newsImg3,
      date: 'Oct 09, 2026',
      author: 'James Wilson',
      category: 'Pastry Guide',
      title: 'The Secret to Thousand-Layer Flaky Croissants',
      desc: 'From temperature-controlled French butter folds to precise rolling, learn what makes every bite crisp outside and pillowy soft inside.',
    },
  ]

  return (
    <section className='container7-section'>
      <div className='container7-wrapper'>
        <div className='section-header'>
          <span className='section-tag'>From Our Kitchen</span>
          <h2 className='section-title'>Recent Bakery News & Stories</h2>
          <p className='section-subtitle'>
            Recipes, artisan secrets, and stories from our warm kitchen to your morning table.
          </p>
        </div>

        <div className='articles-grid'>
          {articles.map((item, index) => (
            <article key={index} className='article-card'>
              <div className='article-img-wrap'>
                <img src={item.img} alt={item.title} className='article-img' />
                <span className='article-cat-badge'>{item.category}</span>
              </div>
              <div className='article-body'>
                <div className='article-meta'>
                  <span><FaCalendarAlt className='meta-icon' /> {item.date}</span>
                  <span><FaUser className='meta-icon' /> {item.author}</span>
                </div>
                <h3 className='article-title'>{item.title}</h3>
                <p className='article-desc'>{item.desc}</p>
                <Link to='/about' className='article-link'>
                  <span>Read Story</span>
                  <FaArrowRight className='link-arrow' />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Container7
