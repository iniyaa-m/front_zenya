import { useState } from 'react'
import { useApp } from '../context/AppContext'
import ProductDetails from './ProductDetails'
import './ProductCard.css'

const ProductCard = ({ product, viewMode = 'grid' }) => {
  const { state, dispatch } = useApp()
  const [showDetails, setShowDetails] = useState(false)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '')
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '')
  const isInWishlist = state.wishlist.find(item => item.id === (product._id || product.id))

  const addToCart = () => {
    const cartItem = {
      ...product,
      selectedSize,
      selectedColor,
      cartId: `${product._id || product.id}-${selectedSize}-${selectedColor}`
    }
    dispatch({ type: 'ADD_TO_CART', payload: cartItem })
  }

  const toggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product._id || product.id })
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
    }
  }

  const getDiscountPercentage = () => {
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>★</span>
    ))
  }

  return (
    <>
      <div className={`product-card ${viewMode} ${!product.inStock ? 'out-of-stock' : ''}`}>
        <div className="product-badges">
          {product.bestseller && <span className="badge bestseller">Bestseller</span>}
          {getDiscountPercentage() > 0 && (
            <span className="badge discount">-{getDiscountPercentage()}%</span>
          )}
          {!product.inStock && <span className="badge out-of-stock">Out of Stock</span>}
        </div>
        
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          <button 
            className={`wishlist-btn ${isInWishlist ? 'active' : ''}`} 
            onClick={toggleWishlist}
          >
            {isInWishlist ? '💔' : '❤️'}
          </button>
          
          <div className="product-overlay">
            <div className="overlay-actions">
              <button 
                className="btn btn-primary" 
                onClick={addToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? '🛒 Add to Cart' : 'Out of Stock'}
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setShowDetails(true)}
              >
                📝 View Details
              </button>
            </div>
          </div>
        </div>
        
        <div className="product-info">
          <div className="brand-name">{product.brand}</div>
          <h3>{product.name}</h3>
          
          <div className="rating">
            <div className="stars">{renderStars(product.rating)}</div>
            <span className="rating-text">({product.reviews})</span>
          </div>
          
          <div className="price-section">
            <span className="current-price">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">₹{product.originalPrice}</span>
            )}
          </div>
          
          {product.colors?.length > 0 && (
            <div className="color-options">
              <span className="option-label">Colors:</span>
              <div className="color-swatches">
                {product.colors.slice(0, 4).map(color => (
                  <button
                    key={color}
                    className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                  />
                ))}
                {product.colors.length > 4 && (
                  <span className="more-colors">+{product.colors.length - 4}</span>
                )}
              </div>
            </div>
          )}
          
          {product.sizes?.length > 0 && (
            <div className="size-options">
              <span className="option-label">Size:</span>
              <select 
                value={selectedSize} 
                onChange={(e) => setSelectedSize(e.target.value)}
                className="size-select"
              >
                {product.sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      
      </div>
      
      {showDetails && (
        <ProductDetails 
          product={product} 
          onClose={() => setShowDetails(false)}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
      )}
    </>
  )
}

export default ProductCard