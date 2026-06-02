import React from 'react'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import './App.css'
import Home from './pages/Home'
import Orderonline from './pages/Orderonline'
import Service from './pages/Service'
import Shop from './pages/Shop'
import Shopdetail from './pages/Shopdetail'
import Cart from './pages/Cart'


function App() {

  const router = createHashRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/shop',
      element:<Shop/>
    },
    {
      path:'/shop/detail/:abc',
      element:<Shopdetail/>
    },
    {
      path:'/service',
      element:<Service/>
    },
    {
      path:'/about',
      element:<About/>
    },
    {
      path:'/login',
      element:<Orderonline/>
    },
    {
      path:'/cart',
      element:<Cart/>
    },
  ])

  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  )
}

export default App
