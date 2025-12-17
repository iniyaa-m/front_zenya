import { useApp } from '../context/AppContext'
import './Wishlist.css'

const Wishlist = () => {
  const { state, dispatch } = useApp()

  const moveToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', payload: item })
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: item.id })
  }

  if (!state.isWishlistOpen) return null

  return (
    <div className="wishlist-sidebar">
      <div className="wishlist-header">
        <h3>Wishlist ({state.wishlist.length})</h3>
        <button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST' })}>×</button>
      </div>
      
      <div className="wishlist-items">
        {state.wishlist.length === 0 ? (
          <p className="empty-wishlist">Your wishlist is empty</p>
        ) : (
          state.wishlist.map(item => (
            <div key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h4>{item.name}</h4>
                <p>${item.price}</p>
                <div className="item-actions">
                  <button className="btn btn-primary btn-sm" onClick={() => moveToCart(item)}>
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: item.id })}>
                💔
              </button>
            </div>
          ))
        )}
      </div>
      
      {state.wishlist.length > 0 && (
        <div className="wishlist-footer">
          <button className="btn btn-outline" onClick={() => {
            state.wishlist.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }))
            state.wishlist.forEach(item => dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: item.id }))
          }}>
            Move All to Cart
          </button>
        </div>
      )}
    </div>
  )
}

export default Wishlist