import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import './SearchBar.css'

const SearchBar = () => {
  const { state, dispatch } = useApp()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState([])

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
    }
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  )

  const handleSearch = (value) => {
    setQuery(value)
    dispatch({ type: 'SET_SEARCH', payload: value })
  }

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="search-input"
        />
        <button className="search-btn">🔍</button>
      </div>
      
      {isOpen && query && (
        <div className="search-results">
          <div className="search-overlay" onClick={() => setIsOpen(false)} />
          <div className="results-dropdown">
            <div className="results-header">
              <span>Search Results ({filteredProducts.length})</span>
              <button onClick={() => setIsOpen(false)}>×</button>
            </div>
            {filteredProducts.length === 0 ? (
              <p className="no-results">No products found</p>
            ) : (
              filteredProducts.slice(0, 5).map(product => (
                <div key={product._id || product.id} className="search-result-item">
                  <img src={product.image} alt={product.name} />
                  <div className="result-info">
                    <h4>{product.name}</h4>
                    <p>₹{product.price}</p>
                  </div>
                  <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      dispatch({ type: 'ADD_TO_CART', payload: product })
                      setIsOpen(false)
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))
            )}
            {filteredProducts.length > 5 && (
              <div className="view-all">
                <button onClick={() => setIsOpen(false)}>View All Results</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchBar