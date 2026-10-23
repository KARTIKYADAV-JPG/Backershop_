import React, { useState } from 'react'
import Nav from '../components/Nav'
import './Shop.css'
import z from '../data/Data'
import Container9 from '../components/Container9'
import { NavLink } from 'react-router-dom'
import { FaSearch, FaShoppingCart, FaEye } from 'react-icons/fa'

function Shop() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Bread', 'Cake', 'Donut', 'Cookie', 'Muffin', 'Rolls']

  const filtered = z.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.category.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  function addToCart(product, event) {
    event.preventDefault()
    const cart = JSON.parse(localStorage.getItem('bakery_cart') || '[]')
    const oldProduct = cart.find((item) => item.id === product.id)
    if (oldProduct) {
      oldProduct.qty += 1
    } else {
      cart.push({ ...product, qty: 1 })
    }
    localStorage.setItem('bakery_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('storage'))
    window.dispatchEvent(new Event('cart-updated'))
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className='shop-page-wrap'>
      <Nav />

      {/* SHOP HERO */}
      <section className='shop-hero-banner'>
        <div className='shop-hero-overlay'></div>
        <div className='shop-hero-inner'>
          <span className='shop-eyebrow'>Fresh Daily • Pure Ingredients</span>
          <h1 className='shop-title'>Artisan Bakery & Sweet Delights</h1>
          <p className='shop-subtitle'>
            Select your favourite handcrafted breads, decadent layer cakes, flaky pastries, and cookies.
          </p>

          <div className='shop-search-bar'>
            <FaSearch className='search-icon' />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search sourdough, cheesecake, croissant, cookie...'
              aria-label='Search bakery products'
            />
            {search && (
              <button className='clear-search-btn' onClick={() => setSearch('')}>
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER PILLS */}
      <div className='category-filter-bar'>
        <div className='filter-scroll'>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <main className='shop-grid-section'>
        <div className='shop-container'>
          <div className='shop-results-meta'>
            <span>Showing <strong>{filtered.length}</strong> fresh products</span>
          </div>

          {filtered.length === 0 ? (
            <div className='no-products-found'>
              <h3>No bakery treats matched "{search}"</h3>
              <p>Try searching for cakes, breads, cookies or clear your filter.</p>
              <button onClick={() => { setSearch(''); setSelectedCategory('All'); }} className='reset-btn'>
                View All Products
              </button>
            </div>
          ) : (
            <div className='products-grid'>
              {filtered.map((data) => {
                return (
                  <article className='product-card' key={data.id}>
                    <NavLink className='product-img-link' to={`/shop/detail/${data.id}`}>
                      <div className='product-img-wrap'>
                        <img src={data.img} alt={data.name} className='product-img' />
                        <span className='product-badge'>{data.category}</span>
                      </div>
                    </NavLink>

                    <div className='product-body'>
                      <span className='product-category'>{data.category}</span>
                      <h3 className='product-name'>
                        <NavLink to={`/shop/detail/${data.id}`}>{data.name}</NavLink>
                      </h3>
                      <div className='product-price-row'>
                        <span className='product-price'>{data.price}</span>
                      </div>

                      <div className='product-btn-row'>
                        <NavLink to={`/shop/detail/${data.id}`} className='btn-view-detail'>
                          <FaEye /> <span>Detail</span>
                        </NavLink>
                        <button onClick={(e) => addToCart(data, e)} className='btn-add-cart'>
                          <FaShoppingCart /> <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Container9 />
    </div>
  )
}

export default Shop
