import React from 'react'
import './Offers.css'

const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>ONLY ON BEST SELLERS PRODUCTS</p>
        <button>Check Now</button>
      </div>
      <div className="offers-right">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" alt="" />
      </div>
    </div>
  )
}

export default Offers
