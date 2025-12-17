import { useEffect, useState } from 'react'
import './Hero.css'

const Hero = ({ onBuyNow }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="hero">
      <div className="hero-bg-text">SUMMER COSMETIC</div>
      <div className="container">
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'fade-in' : ''}`}>
            <span className="script-text">Best</span>
            <h1>CLEAN FRESH</h1>
            <p>
              Discover our premium collection of natural cosmetics designed 
              to enhance your natural beauty. Made with organic ingredients 
              and dermatologically tested for all skin types.
            </p>
            <button className="btn btn-primary" onClick={onBuyNow}>BUY NOW</button>
          </div>
          
          <div className={`hero-image ${isVisible ? 'fade-in' : ''}`}>
            <div className="product-showcase">
              <div className="product-item serum">
                <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=400&fit=crop" alt="Serum" />
              </div>
              <div className="product-item cream">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=250&h=150&fit=crop" alt="Cream" />
              </div>
              <div className="decorative-leaf leaf-1">🍃</div>
              <div className="decorative-leaf leaf-2">🍃</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero