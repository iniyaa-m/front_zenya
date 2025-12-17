import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './Payment.css'

const Payment = ({ orderData, onClose }) => {
  const { state, dispatch } = useApp()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  })
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleCardChange = (e) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value })
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    setProcessing(true)
    
    try {
      // Prepare order data
      const orderPayload = {
        customerName: `${orderData.firstName} ${orderData.lastName}`,
        email: orderData.email,
        phone: orderData.phone,
        address: `${orderData.address}, ${orderData.city}, ${orderData.zipCode}`,
        items: state.cart.map(item => ({
          productId: item._id || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: parseFloat(orderData.total),
        paymentMethod: paymentMethod
      }
      
      // Send order to backend
      const response = await fetch('http://localhost:5000/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      })
      
      if (response.ok) {
        const result = await response.json()
        console.log('Order created successfully:', result.orderId)
        setProcessing(false)
        setSuccess(true)
        dispatch({ type: 'CLEAR_CART' })
        
        setTimeout(() => {
          onClose()
        }, 3000)
      } else {
        throw new Error('Failed to create order')
      }
    } catch (error) {
      console.error('Payment error:', error)
      setProcessing(false)
      alert('Failed to process order. Please try again.')
    }
  }

  if (success) {
    return (
      <div className="payment-modal" onClick={onClose}>
        <div className="payment-container success-container" onClick={(e) => e.stopPropagation()}>
          <div className="success-content">
            <div className="success-icon">✅</div>
            <h2>Payment Successful!</h2>
            <p>Thank you for your order, {orderData.firstName}!</p>
            <p>Order total: ₹{orderData.total}</p>
            <p>You will receive a confirmation email shortly.</p>
            <button className="btn btn-primary" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="payment-modal" onClick={onClose}>
      <div className="payment-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="payment-content">
          <h2>Payment Details</h2>
          
          <div className="payment-methods">
            <label className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}>
              <input
                type="radio"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              💳 Credit/Debit Card
            </label>
            <label className={`payment-option ${paymentMethod === 'paypal' ? 'active' : ''}`}>
              <input
                type="radio"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              🅿️ PayPal
            </label>
            <label className={`payment-option ${paymentMethod === 'apple' ? 'active' : ''}`}>
              <input
                type="radio"
                value="apple"
                checked={paymentMethod === 'apple'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              🍎 Apple Pay
            </label>
          </div>
          
          {paymentMethod === 'card' && (
            <form onSubmit={handlePayment} className="card-form">
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number (1234 5678 9012 3456)"
                value={cardData.cardNumber}
                onChange={handleCardChange}
                required
              />
              <input
                type="text"
                name="cardName"
                placeholder="Cardholder Name"
                value={cardData.cardName}
                onChange={handleCardChange}
                required
              />
              <div className="form-row">
                <input
                  type="text"
                  name="expiryDate"
                  placeholder="MM/YY"
                  value={cardData.expiryDate}
                  onChange={handleCardChange}
                  required
                />
                <input
                  type="text"
                  name="cvv"
                  placeholder="CVV"
                  value={cardData.cvv}
                  onChange={handleCardChange}
                  required
                />
              </div>
              
              <div className="order-summary-payment">
                <div className="summary-row">
                  <span>Order Total:</span>
                  <span>₹{orderData.total}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping to:</span>
                  <span>{orderData.city}</span>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-large"
                disabled={processing}
              >
                {processing ? 'Processing...' : `Pay ₹${orderData.total}`}
              </button>
            </form>
          )}
          
          {paymentMethod !== 'card' && (
            <div className="alternative-payment">
              <p>You will be redirected to {paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete your payment.</p>
              <button 
                className="btn btn-primary btn-large"
                onClick={handlePayment}
                disabled={processing}
              >
                {processing ? 'Processing...' : `Continue with ${paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'}`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Payment