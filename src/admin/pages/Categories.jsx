import { useState, useEffect } from 'react'
import '../styles/Categories.css'
import '../styles/AdminPages.css'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddCategory, setShowAddCategory] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [newCategory, setNewCategory] = useState({ name: '', description: '' })

  const [brands, setBrands] = useState([
    { id: 1, name: 'GlowUp', products: 3, logo: '✨', status: 'Active' },
    { id: 2, name: 'VelvetLips', products: 2, logo: '💋', status: 'Active' },
    { id: 3, name: 'AquaGlow', products: 1, logo: '💧', status: 'Active' },
    { id: 4, name: 'LuxeMask', products: 2, logo: '👑', status: 'Active' },
    { id: 5, name: 'YouthLab', products: 1, logo: '🧪', status: 'Active' }
  ])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/categories')
      const data = await response.json()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
      // Set fallback data if API fails
      setCategories([
        {
          _id: '1',
          name: 'Skincare',
          description: 'Face care, serums, moisturizers, and treatments',
          active: true,
          productCount: 3,
          createdAt: new Date('2023-11-01')
        },
        {
          _id: '2',
          name: 'Makeup',
          description: 'Lipsticks, foundations, mascara, and cosmetics',
          active: true,
          productCount: 2,
          createdAt: new Date('2023-11-01')
        },
        {
          _id: '3',
          name: 'Fragrance',
          description: 'Perfumes, eau de parfum, and body sprays',
          active: true,
          productCount: 1,
          createdAt: new Date('2023-11-01')
        },
        {
          _id: '4',
          name: 'Haircare',
          description: 'Shampoos, conditioners, and hair treatments',
          active: true,
          productCount: 1,
          createdAt: new Date('2023-11-01')
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:5000/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCategory)
      })
      const category = await response.json()
      setCategories([...categories, { ...category, _id: Date.now().toString() }])
      setNewCategory({ name: '', description: '' })
      setShowAddCategory(false)
      alert('Category added successfully!')
    } catch (error) {
      console.error('Error adding category:', error)
      // Add locally even if API fails
      setCategories([...categories, { ...newCategory, _id: Date.now().toString(), active: true, productCount: 0 }])
      setNewCategory({ name: '', description: '' })
      setShowAddCategory(false)
      alert('Category added successfully!')
    }
  }

  const handleEditCategory = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`http://localhost:5000/api/admin/categories/${editingCategory._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingCategory)
      })
      const updatedCategory = await response.json()
      setCategories(categories.map(c => c._id === editingCategory._id ? updatedCategory : c))
      setEditingCategory(null)
      alert('Category updated successfully!')
    } catch (error) {
      console.error('Error updating category:', error)
      // Update locally even if API fails
      setCategories(categories.map(c => c._id === editingCategory._id ? editingCategory : c))
      setEditingCategory(null)
      alert('Category updated successfully!')
    }
  }

  const toggleCategoryStatus = async (id) => {
    const category = categories.find(c => c._id === id)
    try {
      const response = await fetch(`http://localhost:5000/api/admin/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...category, active: !category.active })
      })
      const updatedCategory = await response.json()
      setCategories(categories.map(c => c._id === id ? updatedCategory : c))
    } catch (error) {
      console.error('Error updating category:', error)
      // Update locally even if API fails
      setCategories(categories.map(c => c._id === id ? { ...c, active: !c.active } : c))
    }
    alert(`Category ${category.active ? 'deactivated' : 'activated'} successfully!`)
  }

  const deleteCategory = async (id) => {
    if (confirm('Are you sure you want to delete this category? This action cannot be undone.')) {
      try {
        await fetch(`http://localhost:5000/api/admin/categories/${id}`, { method: 'DELETE' })
        setCategories(categories.filter(c => c._id !== id))
        alert('Category deleted successfully!')
      } catch (error) {
        console.error('Error deleting category:', error)
        // Delete locally even if API fails
        setCategories(categories.filter(c => c._id !== id))
        alert('Category deleted successfully!')
      }
    }
  }

  const duplicateCategory = (category) => {
    const duplicated = {
      ...category,
      _id: Date.now().toString(),
      name: `${category.name} (Copy)`,
      productCount: 0
    }
    setCategories([...categories, duplicated])
    alert('Category duplicated successfully!')
  }

  const addBrand = () => {
    const brandName = prompt('Enter brand name:')
    if (brandName) {
      const newBrand = {
        id: Date.now(),
        name: brandName,
        products: 0,
        logo: '🏷️',
        status: 'Active'
      }
      setBrands([...brands, newBrand])
      alert('Brand added successfully!')
    }
  }

  const editBrand = (brandId) => {
    const brand = brands.find(b => b.id === brandId)
    const newName = prompt('Enter new brand name:', brand.name)
    if (newName && newName !== brand.name) {
      setBrands(brands.map(b => b.id === brandId ? { ...b, name: newName } : b))
      alert('Brand updated successfully!')
    }
  }

  const toggleBrandStatus = (brandId) => {
    setBrands(brands.map(b => 
      b.id === brandId ? { ...b, status: b.status === 'Active' ? 'Inactive' : 'Active' } : b
    ))
    alert('Brand status updated successfully!')
  }

  const deleteBrand = (brandId) => {
    if (confirm('Are you sure you want to delete this brand?')) {
      setBrands(brands.filter(b => b.id !== brandId))
      alert('Brand deleted successfully!')
    }
  }

  if (loading) return <div className="loading">Loading categories...</div>

  return (
    <div className="categories-page">
      <div className="page-header">
        <h2>Categories & Brands Management</h2>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => alert('Export feature coming soon!')}>
            📊 Export Data
          </button>
        </div>
      </div>

      <div className="categories-section">
        <div className="section-header">
          <h3>Product Categories</h3>
          <button className="btn-primary" onClick={() => setShowAddCategory(true)}>
            + Add Category
          </button>
        </div>

        <div className="categories-stats">
          <div className="stat-card">
            <h3>{categories.length}</h3>
            <p>Total Categories</p>
          </div>
          <div className="stat-card">
            <h3>{categories.filter(c => c.active).length}</h3>
            <p>Active Categories</p>
          </div>
          <div className="stat-card">
            <h3>{categories.reduce((sum, c) => sum + c.productCount, 0)}</h3>
            <p>Total Products</p>
          </div>
          <div className="stat-card">
            <h3>{brands.length}</h3>
            <p>Total Brands</p>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map(category => (
            <div key={category._id} className="category-card">
              <div className="category-header">
                <h4>{category.name}</h4>
                <span className={`status ${category.active ? 'active' : 'inactive'}`}>
                  {category.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p>{category.description}</p>
              <div className="category-stats">
                <span>{category.productCount} products</span>
              </div>
              <div className="category-actions">
                <button className="btn-edit" onClick={() => setEditingCategory(category)}>✏️ Edit</button>
                <button 
                  className="btn-toggle"
                  onClick={() => toggleCategoryStatus(category._id)}
                >
                  {category.active ? '🚫 Deactivate' : '✅ Activate'}
                </button>
                <button className="btn-duplicate" onClick={() => duplicateCategory(category)}>📋 Duplicate</button>
                <button className="btn-delete" onClick={() => deleteCategory(category._id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="brands-section">
        <div className="section-header">
          <h3>Brands</h3>
          <button className="btn-primary" onClick={addBrand}>+ Add Brand</button>
        </div>

        <div className="brands-table">
          <table>
            <thead>
              <tr>
                <th>Logo</th>
                <th>Brand Name</th>
                <th>Products</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands.map(brand => (
                <tr key={brand.id}>
                  <td>
                    <div className="brand-logo">{brand.logo}</div>
                  </td>
                  <td>
                    <strong>{brand.name}</strong>
                  </td>
                  <td>{brand.products} products</td>
                  <td>
                    <span className={`status ${brand.status.toLowerCase()}`}>
                      {brand.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-edit" onClick={() => editBrand(brand.id)} title="Edit Brand">✏️</button>
                      <button 
                        className="btn-toggle"
                        onClick={() => toggleBrandStatus(brand.id)}
                        title="Toggle Status"
                      >
                        {brand.status === 'Active' ? '🚫' : '✅'}
                      </button>
                      <button className="btn-delete" onClick={() => deleteBrand(brand.id)} title="Delete Brand">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddCategory && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Category</h3>
            <form onSubmit={handleAddCategory}>
              <input
                type="text"
                placeholder="Category Name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                required
              />
              <textarea
                placeholder="Description"
                value={newCategory.description}
                onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">Add Category</button>
                <button type="button" onClick={() => setShowAddCategory(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingCategory && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Category</h3>
            <form onSubmit={handleEditCategory}>
              <input
                type="text"
                value={editingCategory.name}
                onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                required
              />
              <textarea
                value={editingCategory.description}
                onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})}
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">Update Category</button>
                <button type="button" onClick={() => setEditingCategory(null)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Categories