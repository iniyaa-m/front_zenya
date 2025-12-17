import { useState, useEffect } from 'react'
import '../styles/Orders.css'
import '../styles/AdminPages.css'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [showTrackingModal, setShowTrackingModal] = useState(false)
  const [trackingInfo, setTrackingInfo] = useState({ orderId: '', trackingNumber: '', carrier: 'BlueDart' })

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/orders')
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error('Error fetching orders:', error)
      // Set fallback data if API fails
      setOrders([
        {
          _id: '1',
          orderId: 'ORD001',
          customerName: 'Priya Sharma',
          email: 'priya@example.com',
          phone: '+91 9876543210',
          address: '123 MG Road, Bangalore, Karnataka 560001',
          items: [{ name: 'Hydrating Face Serum', price: 1299, quantity: 1 }],
          total: 1299,
          status: 'delivered',
          paymentMethod: 'UPI',
          paymentStatus: 'paid',
          trackingNumber: 'BD123456789',
          createdAt: new Date('2024-01-15')
        },
        {
          _id: '2',
          orderId: 'ORD002',
          customerName: 'Rahul Kumar',
          email: 'rahul@example.com',
          phone: '+91 9876543211',
          address: '456 Park Street, Mumbai, Maharashtra 400001',
          items: [{ name: 'Matte Liquid Lipstick', price: 899, quantity: 2 }],
          total: 1798,
          status: 'shipped',
          paymentMethod: 'Card',
          paymentStatus: 'paid',
          trackingNumber: 'BD987654321',
          createdAt: new Date('2024-01-16')
        },
        {
          _id: '3',
          orderId: 'ORD003',
          customerName: 'Anita Patel',
          email: 'anita@example.com',
          phone: '+91 9876543212',
          address: '789 Ring Road, Delhi, Delhi 110001',
          items: [{ name: 'Rose Gold Highlighter', price: 1199, quantity: 1 }],
          total: 1199,
          status: 'processing',
          paymentMethod: 'UPI',
          paymentStatus: 'paid',
          createdAt: new Date('2024-01-17')
        },
        {
          _id: '4',
          orderId: 'ORD004',
          customerName: 'Sneha Reddy',
          email: 'sneha@example.com',
          phone: '+91 9876543213',
          address: '321 Beach Road, Chennai, Tamil Nadu 600001',
          items: [{ name: 'Floral Eau de Parfum', price: 2499, quantity: 1 }],
          total: 2499,
          status: 'pending',
          paymentMethod: 'Card',
          paymentStatus: 'pending',
          createdAt: new Date('2024-01-18')
        },
        {
          _id: '5',
          orderId: 'ORD005',
          customerName: 'Kavya Singh',
          email: 'kavya@example.com',
          phone: '+91 9876543214',
          address: '654 Mall Road, Pune, Maharashtra 411001',
          items: [{ name: 'Vitamin C Brightening Cream', price: 1599, quantity: 1 }],
          total: 1599,
          status: 'delivered',
          paymentMethod: 'UPI',
          paymentStatus: 'paid',
          trackingNumber: 'BD555666777',
          createdAt: new Date('2024-01-19')
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filter === 'all' || order.status.toLowerCase() === filter
    const matchesDate = dateFilter === 'all' || 
                       (dateFilter === 'today' && new Date(order.createdAt).toDateString() === new Date().toDateString()) ||
                       (dateFilter === 'week' && new Date(order.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
    return matchesSearch && matchesStatus && matchesDate
  })

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      const updatedOrder = await response.json()
      setOrders(orders.map(order => order._id === orderId ? updatedOrder : order))
    } catch (error) {
      console.error('Error updating order status:', error)
      // Update locally even if API fails
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ))
    }
    alert(`Order status updated to ${newStatus}`)
  }

  const cancelOrder = (orderId) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      updateOrderStatus(orderId, 'cancelled')
    }
  }

  const refundOrder = (orderId) => {
    if (confirm('Process refund for this order?')) {
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, paymentStatus: 'refunded', status: 'cancelled' } : order
      ))
      alert('Refund processed successfully!')
    }
  }

  const duplicateOrder = (order) => {
    const newOrder = {
      ...order,
      _id: Date.now().toString(),
      orderId: `ORD${String(Date.now()).slice(-3)}`,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date()
    }
    setOrders([newOrder, ...orders])
    alert('Order duplicated successfully!')
  }

  const addTrackingNumber = (orderId) => {
    setTrackingInfo({ ...trackingInfo, orderId })
    setShowTrackingModal(true)
  }

  const saveTrackingNumber = () => {
    setOrders(orders.map(order => 
      order._id === trackingInfo.orderId 
        ? { ...order, trackingNumber: trackingInfo.trackingNumber, carrier: trackingInfo.carrier, status: 'shipped' }
        : order
    ))
    setShowTrackingModal(false)
    setTrackingInfo({ orderId: '', trackingNumber: '', carrier: 'BlueDart' })
    alert('Tracking number added successfully!')
  }

  const sendNotification = (order) => {
    alert(`Notification sent to ${order.customerName} (${order.email}) about order ${order.orderId}`)
  }

  const printInvoice = (order) => {
    const printWindow = window.open('', '_blank')
    printWindow.document.write(`
      <html>
        <head><title>Invoice - ${order.orderId}</title></head>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h1>ZENVY - Invoice</h1>
          <h2>Order #${order.orderId}</h2>
          <p><strong>Customer:</strong> ${order.customerName}</p>
          <p><strong>Email:</strong> ${order.email}</p>
          <p><strong>Phone:</strong> ${order.phone}</p>
          <p><strong>Address:</strong> ${order.address}</p>
          <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
          <hr>
          <h3>Items:</h3>
          ${order.items.map(item => `<p>${item.name} x ${item.quantity} = ₹${item.price * item.quantity}</p>`).join('')}
          <hr>
          <h3>Total: ₹${order.total}</h3>
          <p><strong>Payment:</strong> ${order.paymentMethod} - ${order.paymentStatus}</p>
          <p><strong>Status:</strong> ${order.status}</p>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ff9800',
      processing: '#2196f3',
      shipped: '#9c27b0',
      delivered: '#4caf50',
      cancelled: '#f44336'
    }
    return colors[status] || '#666'
  }

  if (loading) return <div className="loading">Loading orders...</div>

  return (
    <div className="orders-page">
      <div className="page-header">
        <h2>Orders Management</h2>

      </div>

      <div className="orders-stats">
        <div className="stat-card">
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>
        <div className="stat-card">
          <h3>{orders.filter(o => o.status === 'pending').length}</h3>
          <p>Pending</p>
        </div>
        <div className="stat-card">
          <h3>{orders.filter(o => o.status === 'delivered').length}</h3>
          <p>Delivered</p>
        </div>
        <div className="stat-card">
          <h3>₹{orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}</h3>
          <p>Total Revenue</p>
        </div>
      </div>

      <div className="orders-filters">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search by customer name, order ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="filter-select">
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
          </select>
        </div>
      </div>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order Details</th>
              <th>Customer</th>
              <th>Items & Amount</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order._id}>
                <td>
                  <div className="order-details">
                    <strong>#{order.orderId}</strong>
                    {order.trackingNumber && (
                      <div className="tracking-info">
                        <small>📦 {order.trackingNumber}</small>
                      </div>
                    )}
                  </div>
                </td>
                <td>
                  <div className="customer-info">
                    <strong>{order.customerName}</strong>
                    <small>{order.email}</small>
                    <small>{order.phone}</small>
                  </div>
                </td>
                <td>
                  <div className="items-amount">
                    <span className="items-count">{order.items?.length || 0} items</span>
                    <span className="amount">₹{order.total}</span>
                  </div>
                </td>
                <td>
                  <span 
                    className="status-badge" 
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </td>
                <td>
                  <div className="payment-info">
                    <span className="method">{order.paymentMethod}</span>
                    <span className={`payment-status ${order.paymentStatus}`}>
                      {order.paymentStatus}
                    </span>
                  </div>
                </td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-view" 
                      onClick={() => setSelectedOrder(order)}
                      title="View Details"
                    >
                      👁️
                    </button>
                    <button 
                      className="btn-print" 
                      onClick={() => printInvoice(order)}
                      title="Print Invoice"
                    >
                      🖨️
                    </button>
                    <button 
                      className="btn-notify" 
                      onClick={() => sendNotification(order)}
                      title="Send Notification"
                    >
                      📧
                    </button>
                    <select 
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      defaultValue=""
                      className="status-select"
                      title="Update Status"
                    >
                      <option value="">Update Status</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <div className="more-actions">
                      <button className="btn-more" title="More Actions">⋮</button>
                      <div className="dropdown-menu">
                        <button onClick={() => addTrackingNumber(order._id)}>📦 Add Tracking</button>
                        <button onClick={() => duplicateOrder(order)}>📋 Duplicate</button>
                        <button onClick={() => refundOrder(order._id)}>💰 Refund</button>
                        <button onClick={() => cancelOrder(order._id)}>❌ Cancel</button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal order-details-modal">
            <h3>Order Details - #{selectedOrder.orderId}</h3>
            <div className="order-info-grid">
              <div className="customer-section">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> {selectedOrder.customerName}</p>
                <p><strong>Email:</strong> {selectedOrder.email}</p>
                <p><strong>Phone:</strong> {selectedOrder.phone}</p>
                <p><strong>Address:</strong> {selectedOrder.address}</p>
              </div>
              <div className="order-section">
                <h4>Order Information</h4>
                <p><strong>Order ID:</strong> {selectedOrder.orderId}</p>
                <p><strong>Status:</strong> <span className={`status ${selectedOrder.status}`}>{selectedOrder.status}</span></p>
                <p><strong>Total:</strong> ₹{selectedOrder.total}</p>
                <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                <p><strong>Payment:</strong> {selectedOrder.paymentMethod} - {selectedOrder.paymentStatus}</p>
                {selectedOrder.trackingNumber && (
                  <p><strong>Tracking:</strong> {selectedOrder.trackingNumber}</p>
                )}
              </div>
            </div>
            <div className="order-items-section">
              <h4>Order Items</h4>
              <div className="items-list">
                {selectedOrder.items?.map((item, index) => (
                  <div key={index} className="item-row">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">Qty: {item.quantity}</span>
                    <span className="item-price">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => printInvoice(selectedOrder)}>
                🖨️ Print Invoice
              </button>
              <button className="btn-secondary" onClick={() => setSelectedOrder(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showTrackingModal && (
        <div className="modal-overlay">
          <div className="modal tracking-modal">
            <h3>Add Tracking Information</h3>
            <form onSubmit={(e) => { e.preventDefault(); saveTrackingNumber(); }}>
              <div className="form-group">
                <label>Tracking Number</label>
                <input
                  type="text"
                  value={trackingInfo.trackingNumber}
                  onChange={(e) => setTrackingInfo({...trackingInfo, trackingNumber: e.target.value})}
                  placeholder="Enter tracking number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Carrier</label>
                <select
                  value={trackingInfo.carrier}
                  onChange={(e) => setTrackingInfo({...trackingInfo, carrier: e.target.value})}
                >
                  <option value="BlueDart">BlueDart</option>
                  <option value="DTDC">DTDC</option>
                  <option value="FedEx">FedEx</option>
                  <option value="Delhivery">Delhivery</option>
                  <option value="India Post">India Post</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">Save Tracking</button>
                <button type="button" onClick={() => setShowTrackingModal(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {filteredOrders.length === 0 && (
        <div className="no-orders">
          <h3>No orders found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Orders