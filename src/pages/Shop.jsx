import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { useApp } from '../context/AppContext'
import './Shop.css'

const Shop = () => {
  const { state } = useApp()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    priceRange: 'all',
    inStock: false,
    bestseller: false
  })
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  
  useEffect(() => {
    fetchProducts()
  }, [])
  
  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = state.searchQuery === '' || 
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(state.searchQuery.toLowerCase())
    
    const matchesCategory = filters.category === 'all' || product.category === filters.category
    const matchesBrand = filters.brand === 'all' || product.brand === filters.brand
    const matchesStock = !filters.inStock || product.inStock
    const matchesBestseller = !filters.bestseller || product.bestseller
    
    let matchesPrice = true
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number)
      matchesPrice = product.price >= min && (max ? product.price <= max : true)
    }
    
    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesStock && matchesBestseller
  })
  
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price
      case 'rating': return b.rating - a.rating
      case 'newest': return b.id - a.id
      default: return a.name.localeCompare(b.name)
    }
  })
  
  const brands = [...new Set(products.map(p => p.brand))]
  
  if (loading) {
    return (
      <div className="shop">
        <div className="container">
          <div className="loading">Loading products...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="shop">
      <div className="container">
        <div className="shop-banner">
          <div className="banner-bg"></div>
          <div className="banner-content">
            <div className="banner-text">
              <span className="banner-tag animate-pulse">Premium Collection</span>
              <h2 className="animate-slide-up">Discover Your Glow</h2>
              <p className="animate-fade-in">Luxury cosmetics crafted with natural ingredients for radiant beauty</p>
              <div className="banner-features">
                <span className="animate-bounce">🌿 100% Natural & Organic</span>
                <span className="animate-bounce">🧪 Dermatologically Tested</span>
                <span className="animate-bounce">🐰 Cruelty-Free & Vegan</span>
                <span className="animate-bounce">✨ Award-Winning Formulas</span>
              </div>
            </div>
            <div className="banner-image">
              <div className="floating-products">
                <div className="product-float product-1"></div>
                <div className="product-float product-2"></div>
                <div className="product-float product-3"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="shop-header">
          <h1>Premium Beauty Collection</h1>
          <p>Discover {products.length} carefully curated products from top brands</p>
        </div>
        
        <div className="shop-controls">
          <div className="filters-section">
            <div className="filter-group">
              <label>Category:</label>
              <select 
                value={filters.category} 
                onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                <option value="all">All Categories</option>
                <option value="skincare">Skincare</option>
                <option value="makeup">Makeup</option>
                <option value="fragrance">Fragrance</option>
                <option value="haircare">Haircare</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>Brand:</label>
              <select 
                value={filters.brand} 
                onChange={(e) => setFilters({...filters, brand: e.target.value})}
              >
                <option value="all">All Brands</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Price Range:</label>
              <select 
                value={filters.priceRange} 
                onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
              >
                <option value="all">All Prices</option>
                <option value="0-25">Under $25</option>
                <option value="25-50">$25 - $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100">Over $100</option>
              </select>
            </div>
            
            <div className="filter-toggles">
              <label className="toggle">
                <input 
                  type="checkbox" 
                  checked={filters.inStock}
                  onChange={(e) => setFilters({...filters, inStock: e.target.checked})}
                />
                In Stock Only
              </label>
              <label className="toggle">
                <input 
                  type="checkbox" 
                  checked={filters.bestseller}
                  onChange={(e) => setFilters({...filters, bestseller: e.target.checked})}
                />
                Bestsellers Only
              </label>
            </div>
          </div>
          
          <div className="sort-view-section">
            <div className="sort-group">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
            
            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                📊 Grid
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                📋 List
              </button>
            </div>
          </div>
        </div>
        
        <div className="results-info">
          <span>Showing {sortedProducts.length} of {products.length} products</span>
        </div>
        
        <div className={`products-container ${viewMode}`}>
          {sortedProducts.map(product => (
            <ProductCard key={product._id || product.id} product={product} viewMode={viewMode} />
          ))}
        </div>
        
        {sortedProducts.length === 0 && (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setFilters({
                  category: 'all',
                  brand: 'all',
                  priceRange: 'all',
                  inStock: false,
                  bestseller: false
                })
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop