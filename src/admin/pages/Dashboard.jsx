import { useState, useEffect } from 'react'
import '../styles/Dashboard.css'
import '../styles/AdminPages.css'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [topProducts, setTopProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [productsRes, ordersRes, usersRes] = await Promise.all([
        fetch('http://localhost:5000/api/admin/products'),
        fetch('http://localhost:5000/api/admin/orders'),
        fetch('http://localhost:5000/api/admin/users')
      ])
      
      const productsData = await productsRes.json()
      const ordersData = await ordersRes.json()
      const usersData = await usersRes.json()
      
      const totalRevenue = ordersData.reduce((sum, order) => sum + (order.total || 0), 0)
      
      setStats({
        totalProducts: productsData.length,
        totalOrders: ordersData.length,
        totalRevenue: totalRevenue,
        totalUsers: usersData.length
      })
      setRecentOrders(ordersData.slice(0, 5))
      setTopProducts(productsData.slice(0, 5))
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setStats({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        totalUsers: 0
      })
      setRecentOrders([])
      setTopProducts([])
    } finally {
      setLoading(false)
    }
  }

  const getGrowthPercentage = (current, previous) => {
    if (previous === 0) return 0
    return ((current - previous) / previous * 100).toFixed(1)
  }

  if (loading) return <div className="loading">Loading dashboard...</div>

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Welcome back! Here's what's happening with your Zenvy store.</p>
      </div>

      <div className="kpi-cards">
        <div className="kpi-card">
          <div className="kpi-icon">💄</div>
          <div className="kpi-content">
            <h3>{stats.totalProducts}</h3>
            <p>Total Products</p>
            <span className="growth positive">+12% from last month</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">📦</div>
          <div className="kpi-content">
            <h3>{stats.totalOrders}</h3>
            <p>Total Orders</p>
            <span className="growth positive">+8% from last month</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <h3>₹{stats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
            <span className="growth positive">+15% from last month</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">👥</div>
          <div className="kpi-content">
            <h3>{stats.totalUsers}</h3>
            <p>Active Users</p>
            <span className="growth positive">+5% from last month</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-row">
          <div className="chart-section">
            <div className="chart-card">
              <h3>Monthly Revenue Trend</h3>
              <div className="chart-placeholder">
                <div className="chart-bars">
                  <div className="bar" style={{height: '60%'}} data-value="₹45,000"></div>
                  <div className="bar" style={{height: '80%'}} data-value="₹60,000"></div>
                  <div className="bar" style={{height: '45%'}} data-value="₹33,750"></div>
                  <div className="bar" style={{height: '90%'}} data-value="₹67,500"></div>
                  <div className="bar" style={{height: '70%'}} data-value="₹52,500"></div>
                  <div className="bar" style={{height: '95%'}} data-value="₹71,250"></div>
                </div>
                <div className="chart-labels">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                </div>
              </div>
            </div>
          </div>

          <div className="quick-stats">
            <div className="quick-stat-card">
              <h4>Today's Sales</h4>
              <div className="stat-value">₹12,450</div>
              <div className="stat-change positive">+₹2,100 from yesterday</div>
            </div>
            <div className="quick-stat-card">
              <h4>Pending Orders</h4>
              <div className="stat-value">{recentOrders.filter(o => o.status === 'pending').length}</div>
              <div className="stat-change">Need attention</div>
            </div>
            <div className="quick-stat-card">
              <h4>Low Stock Items</h4>
              <div className="stat-value">3</div>
              <div className="stat-change warning">Restock needed</div>
            </div>
          </div>
        </div>

        <div className="dashboard-row">
          <div className="recent-orders">
            <div className="section-card">
              <div className="section-header">
                <h3>Recent Orders</h3>
                <a href="/admin/orders" className="view-all">View All</a>
              </div>
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order._id}>
                        <td>#{order.orderId}</td>
                        <td>{order.customerName}</td>
                        <td>₹{order.total}</td>
                        <td>
                          <span className={`status ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="top-products">
            <div className="section-card">
              <div className="section-header">
                <h3>Top Products</h3>
                <a href="/admin/products" className="view-all">View All</a>
              </div>
              <div className="products-list">
                {topProducts.map(product => (
                  <div key={product._id} className="product-item">
                    <img src={product.image} alt={product.name} className="product-thumb" />
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p>{product.brand}</p>
                      <span className="price">₹{product.price}</span>
                    </div>
                    <div className="product-stats">
                      <span className="sales">45 sold</span>
                      <span className={`stock ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="activity-feed">
          <div className="section-card">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">📦</div>
                <div className="activity-content">
                  <p><strong>New order received</strong> from Priya Sharma</p>
                  <span className="activity-time">2 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">👤</div>
                <div className="activity-content">
                  <p><strong>New user registered:</strong> rahul.kumar@email.com</p>
                  <span className="activity-time">15 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">💄</div>
                <div className="activity-content">
                  <p><strong>Product updated:</strong> Hydrating Face Serum</p>
                  <span className="activity-time">1 hour ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">📊</div>
                <div className="activity-content">
                  <p><strong>Daily report generated</strong> for January 15, 2024</p>
                  <span className="activity-time">3 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard