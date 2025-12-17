import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Cart.css'

const Cart = () => {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: id })
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity } })
    }
  }

  const getTotal = () => {
    return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
  }

  if (!state.isCartOpen) return null

  return (
    <div className="cart-sidebar">
      <div className="cart-header">
        <h3>Shopping Cart ({state.cart.length})</h3>
        <button onClick={() => dispatch({ type: 'TOGGLE_CART' })}>×</button>
      </div>
      
      <div className="cart-items">
        {state.cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          state.cart.map(item => (
            <div key={item.cartId || item._id || item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.cartId || item._id || item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartId || item._id || item.id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.cartId || item._id || item.id })}>
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
      
      {state.cart.length > 0 && (
        <div className="cart-footer">
          <div className="cart-total">
            <strong>Total: ₹{getTotal()}</strong>
          </div>
          <button 
            className="btn btn-primary checkout-btn"
            onClick={() => {
              dispatch({ type: 'TOGGLE_CART' })
              navigate('/checkout')
            }}
          >
            Checkout
          </button>
          <button className="btn btn-outline" onClick={() => dispatch({ type: 'CLEAR_CART' })}>
            Clear Cart
          </button>
        </div>
      )}
    </div>
  )
}

export default Cart