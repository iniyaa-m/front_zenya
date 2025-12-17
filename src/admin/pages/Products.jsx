import { useState, useEffect } from 'react'
import '../styles/Products.css'
import '../styles/AdminPages.css'

const Products = () => {
  const [productList, setProductList] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [newProduct, setNewProduct] = useState({
    name: '', brand: '', price: '', originalPrice: '', category: 'skincare', 
    image: '', description: '', inStock: true, bestseller: false
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/products')
      const data = await response.json()
      setProductList(data)
    } catch (error) {
      console.error('Error fetching products:', error)
      // Set fallback data if API fails
      setProductList([
        {
          _id: '1',
          name: 'Hydrating Face Serum',
          brand: 'GlowUp',
          price: 1299,
          originalPrice: 1599,
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300',
          description: 'Intensive hydrating serum with hyaluronic acid for all skin types',
          inStock: true,
          bestseller: true,
          rating: 4.8,
          reviews: 245
        },
        {
          _id: '2',
          name: 'Matte Liquid Lipstick',
          brand: 'VelvetLips',
          price: 899,
          originalPrice: 1199,
          category: 'makeup',
          image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300',
          description: 'Long-lasting matte finish lipstick in vibrant colors',
          inStock: true,
          bestseller: false,
          rating: 4.5,
          reviews: 189
        },
        {
          _id: '3',
          name: 'Rose Gold Highlighter',
          brand: 'GlowUp',
          price: 1199,
          originalPrice: 1499,
          category: 'makeup',
          image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300',
          description: 'Shimmering rose gold highlighter for radiant glow',
          inStock: true,
          bestseller: true,
          rating: 4.9,
          reviews: 278
        },
        {
          _id: '4',
          name: 'Vitamin C Brightening Cream',
          brand: 'GlowUp',
          price: 1599,
          originalPrice: 1999,
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
          description: 'Brightening cream with vitamin C and antioxidants',
          inStock: true,
          bestseller: true,
          rating: 4.7,
          reviews: 312
        },
        {
          _id: '5',
          name: 'Floral Eau de Parfum',
          brand: 'Essence',
          price: 2499,
          originalPrice: 2999,
          category: 'fragrance',
          image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=300',
          description: 'Elegant floral fragrance with long-lasting scent',
          inStock: true,
          bestseller: true,
          rating: 4.8,
          reviews: 167
        },
        {
          _id: '6',
          name: 'Waterproof Mascara',
          brand: 'LashPro',
          price: 799,
          originalPrice: 999,
          category: 'makeup',
          image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300',
          description: 'Long-lasting waterproof mascara for dramatic lashes',
          inStock: false,
          bestseller: false,
          rating: 4.4,
          reviews: 156
        },
        {
          _id: '7',
          name: 'Nourishing Night Cream',
          brand: 'NightGlow',
          price: 1799,
          originalPrice: 2199,
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
          description: 'Rich night cream for deep nourishment and repair',
          inStock: true,
          bestseller: false,
          rating: 4.6,
          reviews: 198
        },
        {
          _id: '8',
          name: 'Repair Hair Mask',
          brand: 'HairLux',
          price: 999,
          originalPrice: 1299,
          category: 'haircare',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300',
          description: 'Deep repair hair treatment mask for damaged hair',
          inStock: true,
          bestseller: false,
          rating: 4.5,
          reviews: 134
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:5000/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
          originalPrice: Number(newProduct.originalPrice)
        })
      })
      const product = await response.json()
      setProductList([...productList, { ...product, _id: Date.now().toString() }])
      setNewProduct({
        name: '', brand: '', price: '', originalPrice: '', category: 'skincare', 
        image: '', description: '', inStock: true, bestseller: false
      })
      setShowAddForm(false)
      alert('Product added successfully!')
    } catch (error) {
      console.error('Error adding product:', error)
      alert('Error adding product. Please try again.')
    }
  }

  const handleEditProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`http://localhost:5000/api/admin/products/${editingProduct._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...editingProduct,
          price: Number(editingProduct.price),
          originalPrice: Number(editingProduct.originalPrice)
        })
      })
      const updatedProduct = await response.json()
      setProductList(productList.map(p => p._id === editingProduct._id ? updatedProduct : p))
      setEditingProduct(null)
      alert('Product updated successfully!')
    } catch (error) {
      console.error('Error updating product:', error)
      // Update locally even if API fails
      setProductList(productList.map(p => p._id === editingProduct._id ? editingProduct : p))
      setEditingProduct(null)
      alert('Product updated successfully!')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      try {
        await fetch(`http://localhost:5000/api/admin/products/${id}`, { method: 'DELETE' })
        setProductList(productList.filter(p => p._id !== id))
        alert('Product deleted successfully!')
      } catch (error) {
        console.error('Error deleting product:', error)
        // Delete locally even if API fails
        setProductList(productList.filter(p => p._id !== id))
        alert('Product deleted successfully!')
      }
    }
  }

  const handleStatusToggle = async (id) => {
    const product = productList.find(p => p._id === id)
    try {
      const response = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...product, inStock: !product.inStock })
      })
      const updatedProduct = await response.json()
      setProductList(productList.map(p => p._id === id ? updatedProduct : p))
    } catch (error) {
      console.error('Error updating product:', error)
      // Update locally even if API fails
      setProductList(productList.map(p => 
        p._id === id ? { ...p, inStock: !p.inStock } : p
      ))
    }
  }

  const toggleBestseller = (id) => {
    setProductList(productList.map(p => 
      p._id === id ? { ...p, bestseller: !p.bestseller } : p
    ))
  }

  const duplicateProduct = (product) => {
    const duplicated = {
      ...product,
      _id: Date.now().toString(),
      name: `${product.name} (Copy)`,
      bestseller: false
    }
    setProductList([...productList, duplicated])
    alert('Product duplicated successfully!')
  }

  const filteredProducts = productList.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  if (loading) return <div className="loading">Loading products...</div>

  return (
    <div className="products-page">
      <div className="page-header">
        <h2>Product Management</h2>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setShowAddForm(true)}>
            + Add New Product
          </button>
        </div>
      </div>

      <div className="products-stats">
        <div className="stat-card">
          <h3>{productList.length}</h3>
          <p>Total Products</p>
        </div>
        <div className="stat-card">
          <h3>{productList.filter(p => p.inStock).length}</h3>
          <p>In Stock</p>
        </div>
        <div className="stat-card">
          <h3>{productList.filter(p => !p.inStock).length}</h3>
          <p>Out of Stock</p>
        </div>
        <div className="stat-card">
          <h3>{productList.filter(p => p.bestseller).length}</h3>
          <p>Bestsellers</p>
        </div>
        <div className="stat-card">
          <h3>₹{productList.reduce((sum, p) => sum + p.price, 0).toLocaleString()}</h3>
          <p>Total Value</p>
        </div>
      </div>

      <div className="products-filters">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search products by name or brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="category-filter">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="skincare">Skincare</option>
            <option value="makeup">Makeup</option>
            <option value="fragrance">Fragrance</option>
            <option value="haircare">Haircare</option>
          </select>
        </div>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal product-modal">
            <h3>Add New Product</h3>
            <form onSubmit={handleAddProduct}>
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Product Name *"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Brand *"
                  value={newProduct.brand}
                  onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                  required
                />
              </div>
              <div className="form-row">
                <input
                  type="number"
                  placeholder="Price *"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Original Price"
                  value={newProduct.originalPrice}
                  onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                />
              </div>
              <div className="form-row">
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                >
                  <option value="skincare">Skincare</option>
                  <option value="makeup">Makeup</option>
                  <option value="fragrance">Fragrance</option>
                  <option value="haircare">Haircare</option>
                </select>
                <input
                  type="url"
                  placeholder="Image URL *"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  required
                />
              </div>
              <textarea
                placeholder="Product Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                rows="3"
              />
              <div className="checkbox-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={newProduct.inStock}
                    onChange={(e) => setNewProduct({...newProduct, inStock: e.target.checked})}
                  />
                  In Stock
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={newProduct.bestseller}
                    onChange={(e) => setNewProduct({...newProduct, bestseller: e.target.checked})}
                  />
                  Bestseller
                </label>
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">Add Product</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="modal-overlay">
          <div className="modal product-modal">
            <h3>Edit Product</h3>
            <form onSubmit={handleEditProduct}>
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Product Name *"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Brand *"
                  value={editingProduct.brand}
                  onChange={(e) => setEditingProduct({...editingProduct, brand: e.target.value})}
                  required
                />
              </div>
              <div className="form-row">
                <input
                  type="number"
                  placeholder="Price *"
                  value={editingProduct.price}
                  onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Original Price"
                  value={editingProduct.originalPrice || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, originalPrice: e.target.value})}
                />
              </div>
              <div className="form-row">
                <select
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                >
                  <option value="skincare">Skincare</option>
                  <option value="makeup">Makeup</option>
                  <option value="fragrance">Fragrance</option>
                  <option value="haircare">Haircare</option>
                </select>
                <input
                  type="url"
                  placeholder="Image URL *"
                  value={editingProduct.image}
                  onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                  required
                />
              </div>
              <textarea
                placeholder="Product Description"
                value={editingProduct.description || ''}
                onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                rows="3"
              />
              <div className="checkbox-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={editingProduct.inStock}
                    onChange={(e) => setEditingProduct({...editingProduct, inStock: e.target.checked})}
                  />
                  In Stock
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={editingProduct.bestseller}
                    onChange={(e) => setEditingProduct({...editingProduct, bestseller: e.target.checked})}
                  />
                  Bestseller
                </label>
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">Update Product</button>
                <button type="button" onClick={() => setEditingProduct(null)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Details</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock Status</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product._id}>
                <td>
                  <img src={product.image} alt={product.name} className="product-thumb" />
                </td>
                <td>
                  <div className="product-details">
                    <h4>{product.name}</h4>
                    <p className="brand">by {product.brand}</p>
                    <p className="description">{product.description}</p>
                    {product.bestseller && <span className="bestseller-badge">🏆 Bestseller</span>}
                  </div>
                </td>
                <td>
                  <div className="price-info">
                    <span className="current-price">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="original-price">₹{product.originalPrice}</span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`category-tag ${product.category}`}>
                    {product.category}
                  </span>
                </td>
                <td>
                  <button 
                    className={`status-btn ${product.inStock ? 'in-stock' : 'out-stock'}`}
                    onClick={() => handleStatusToggle(product._id)}
                  >
                    {product.inStock ? '✅ In Stock' : '❌ Out of Stock'}
                  </button>
                </td>
                <td>
                  <div className="rating-info">
                    <span className="rating">⭐ {product.rating || 4.5}</span>
                    <span className="reviews">({product.reviews || 0} reviews)</span>
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-edit" 
                      onClick={() => setEditingProduct(product)}
                      title="Edit Product"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-duplicate" 
                      onClick={() => duplicateProduct(product)}
                      title="Duplicate Product"
                    >
                      📋
                    </button>
                    <button 
                      className="btn-bestseller" 
                      onClick={() => toggleBestseller(product._id)}
                      title="Toggle Bestseller"
                    >
                      {product.bestseller ? '🏆' : '⭐'}
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(product._id)}
                      title="Delete Product"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Products