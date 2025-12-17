import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const { dispatch } = useApp()
  const navigate = useNavigate()
  const featuredProducts = products.slice(0, 3)
  
  const handleBuyNow = () => {
    // Add featured product to cart and go to shop
    const featuredProduct = products[0] // First product as featured
    dispatch({ type: 'ADD_TO_CART', payload: featuredProduct })
    dispatch({ type: 'TOGGLE_CART' }) // Open cart
    navigate('/shop')
  }

  return (
    <div className="home">
      <Hero onBuyNow={handleBuyNow} />
      
      {/* Featured Products Section */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Discover our most popular beauty essentials</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Natural Beauty, Naturally You</h2>
              <p>
                We believe in the power of natural ingredients to enhance your 
                natural beauty. Our products are carefully crafted with organic 
                ingredients and are dermatologically tested to ensure they're 
                gentle on all skin types.
              </p>
              <ul className="features">
                <li>✓ 100% Natural Ingredients</li>
                <li>✓ Dermatologically Tested</li>
                <li>✓ Cruelty-Free</li>
                <li>✓ Eco-Friendly Packaging</li>
              </ul>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop" alt="Natural Ingredients" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home