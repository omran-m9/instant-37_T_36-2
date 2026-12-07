import React from 'react'
import Navbar from '../Home/Navbar'

import { CartProvider } from 'react-use-cart'

function Contact() {
  return (
    <CartProvider>
      <Navbar/>
      <h1>Hello From Contact Page</h1>
      <br/>
      <br/>
      <br/>
      <br/>
    
    </CartProvider>
  )
}

export default Contact
