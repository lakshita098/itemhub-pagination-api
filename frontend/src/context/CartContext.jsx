import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const loadState = () => {
  try {
    const cart = JSON.parse(localStorage.getItem('itemhub_cart') || '[]');
    const wishlist = JSON.parse(localStorage.getItem('itemhub_wishlist') || '[]');
    return { cart, wishlist };
  } catch { return { cart: [], wishlist: [] }; }
};

const reducer = (state, action) => {
  let next;
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.item.id);
      next = existing
        ? { ...state, cart: state.cart.map(i => i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i) }
        : { ...state, cart: [...state.cart, { ...action.item, quantity: 1 }] };
      break;
    }
    case 'REMOVE_FROM_CART':
      next = { ...state, cart: state.cart.filter(i => i.id !== action.id) };
      break;
    case 'UPDATE_QUANTITY':
      next = { ...state, cart: state.cart.map(i => i.id === action.id ? { ...i, quantity: Math.max(1, action.quantity) } : i) };
      break;
    case 'CLEAR_CART':
      next = { ...state, cart: [] };
      break;
    case 'ADD_TO_WISHLIST':
      next = state.wishlist.find(i => i.id === action.item.id)
        ? state
        : { ...state, wishlist: [...state.wishlist, action.item] };
      break;
    case 'REMOVE_FROM_WISHLIST':
      next = { ...state, wishlist: state.wishlist.filter(i => i.id !== action.id) };
      break;
    default: next = state;
  }
  localStorage.setItem('itemhub_cart', JSON.stringify(next.cart));
  localStorage.setItem('itemhub_wishlist', JSON.stringify(next.wishlist));
  return next;
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  const addToCart = (item) => dispatch({ type: 'ADD_TO_CART', item });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE_FROM_CART', id });
  const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', id, quantity });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const addToWishlist = (item) => dispatch({ type: 'ADD_TO_WISHLIST', item });
  const removeFromWishlist = (id) => dispatch({ type: 'REMOVE_FROM_WISHLIST', id });
  const isInWishlist = (id) => state.wishlist.some(i => i.id === id);
  const cartQuantity = (id) => state.cart.find(i => i.id === id)?.quantity ?? 0;
  const cartTotal = state.cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const cartCount = state.cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart: state.cart, wishlist: state.wishlist,
      cartCount, cartTotal,
      addToCart, removeFromCart, updateQuantity, clearCart,
      addToWishlist, removeFromWishlist, isInWishlist, cartQuantity
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
