import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png'
import arrow_icon from '../Assets/arrow.png'
import { Link } from 'react-router-dom'


const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>NEW VIBES, NEW YOU</h2>
        <div>
            <div className="hero-hand-icon">
                <p>Fresh styles just dropped </p>
            </div>
            <p>Don't keep them waiting</p>

        </div>
        <Link to='/latest-collection' className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src={arrow_icon} alt="" />
        </Link>
      </div>
      <div className="hero-right">
        <img src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80" alt="" />
      </div>
    </div>
  )
}

export default Hero
