import { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  cart: [],
  wishlist: [],
  isLoginOpen: false,
  searchQuery: '',
  isCartOpen: false,
  isWishlistOpen: false
}

const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isLoginOpen: false }
    case 'LOGOUT':
      return { ...state, user: null }
    case 'TOGGLE_LOGIN':
      return { ...state, isLoginOpen: !state.isLoginOpen }
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) }
    case 'ADD_TO_WISHLIST':
      if (state.wishlist.find(item => item.id === action.payload.id)) return state
      return { ...state, wishlist: [...state.wishlist, action.payload] }
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlist: state.wishlist.filter(item => item.id !== action.payload) }
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen }
    case 'TOGGLE_WISHLIST':
      return { ...state, isWishlistOpen: !state.isWishlistOpen }
    default:
      return state
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}