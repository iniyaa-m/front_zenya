import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './ProductDetails.css'

const ProductDetails = ({ 
  product, 
  onClose, 
  selectedSize, 
  setSelectedSize, 
  selectedColor, 
  setSelectedColor 
}) => {
  const { state, dispatch } = useApp()
  const [activeTab, setActiveTab] = useState('description')
  const [quantity, setQuantity] = useState(1)
  const isInWishlist = state.wishlist.find(item => item.id === (product._id || product.id))

  const addToCart = () => {
    const cartItem = {
      ...product,
      selectedSize,
      selectedColor,
      quantity,
      cartId: `${product._id || product.id}-${selectedSize}-${selectedColor}`
    }
    dispatch({ type: 'ADD_TO_CART', payload: cartItem })
    onClose()
  }

  const toggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product._id || product.id })
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product })
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''}`}>⭐</span>
    ))
  }

  return (
    <div className="product-details-modal" onClick={onClose}>
      <div className="details-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="details-content">
          <div className="details-image">
            <img src={product.image} alt={product.name} />
            <div className="image-badges">
              {product.bestseller && <span className="badge bestseller">Bestseller</span>}
              {!product.inStock && <span className="badge out-of-stock">Out of Stock</span>}
            </div>
          </div>
          
          <div className="details-info">
            <div className="product-header">
              <span className="brand">{product.brand}</span>
              <h1>{product.name}</h1>
              <div className="rating-section">
                <div className="stars">{renderStars(product.rating)}</div>
                <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>
            
            <div className="price-section">
              <span className="current-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="original-price">₹{product.originalPrice}</span>
                  <span className="discount-badge">
                    Save ₹{(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>
            
            <div className="product-options">
              {product.colors?.length > 0 && (
                <div className="option-group">
                  <label>Color: <strong>{selectedColor}</strong></label>
                  <div className="color-grid">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                        onClick={() => setSelectedColor(color)}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {product.sizes?.length > 0 && (
                <div className="option-group">
                  <label>Size: <strong>{selectedSize}</strong></label>
                  <div className="size-grid">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="quantity-group">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>
            
            <div className="action-buttons">
              <button 
                className="btn btn-primary btn-large" 
                onClick={addToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? `Add to Cart - ₹${(product.price * quantity)}` : 'Out of Stock'}
              </button>
              <button 
                className={`btn btn-wishlist ${isInWishlist ? 'active' : ''}`} 
                onClick={toggleWishlist}
              >
                {isInWishlist ? '💔 Remove' : '❤️ Add to Wishlist'}
              </button>
            </div>
            
            <div className="product-tabs">
              <div className="tab-headers">
                <button 
                  className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ingredients')}
                >
                  Ingredients
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'skintype' ? 'active' : ''}`}
                  onClick={() => setActiveTab('skintype')}
                >
                  Skin Type
                </button>
              </div>
              
              <div className="tab-content">
                {activeTab === 'description' && (
                  <div className="tab-panel">
                    <p>{product.description}</p>
                  </div>
                )}
                {activeTab === 'ingredients' && (
                  <div className="tab-panel">
                    <div className="ingredients-list">
                      {product.ingredients?.map(ingredient => (
                        <span key={ingredient} className="ingredient-tag">{ingredient}</span>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === 'skintype' && (
                  <div className="tab-panel">
                    <div className="skin-types">
                      {product.skinType?.map(type => (
                        <span key={type} className="skin-type-tag">{type}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails