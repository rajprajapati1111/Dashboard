import React from 'react' 
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './assets/pages/Home'
import Login from './assets/pages/Login'
import SignUP from './assets/pages/SignUP'
import Products from './assets/pages/Products'
import Analytics from './assets/pages/Analytics'
import OrdersMap from './assets/pages/OrdersMap'
import Ecommerce from './assets/pages/Ecommerce'
import Job from './assets/pages/Job'


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/signup' element={<SignUP/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/produts' element={<Products/>} />
          <Route path='/Analytics' element={<Analytics/>} />
          <Route path='/OrdersMap' element={<OrdersMap/>} />
          <Route path='/Ecommerce' element={<Ecommerce/>} />
          <Route path='/Job' element={<Job/>} />
          <Route path='*' element='Page not found' />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
