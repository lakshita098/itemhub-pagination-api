import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastContainer';

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { addToast } = useToast();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) requestAnimationFrame(() => setVisible(true));
    else setVisible(false);
  }, [open]);

  const handleCheckout = () => {
    clearCart();
    onClose();
    addToast('Order placed! Thank you for shopping.', 'success');
  };

  const catBadge = {
    Electronics: 'bg-blue-100 text-blue-800',
    Books: 'bg-purple-100 text-purple-800',
    Clothing: 'bg-pink-100 text-pink-800',
    Home: 'bg-orange-100 text-orange-800',
    Sports: 'bg-green-100 text-green-800',
    Beauty: 'bg-rose-100 text-rose-800',
  };

  if (!open && !visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${visible ? 'opacity-40' : 'opacity-0'}`} onClick={onClose} />
      <div className={`relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col transition-transform duration-300 ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">✕</button>
        </div>

        <div className="flex-grow overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl font-light mb-3">—</p>
              <p className="font-medium">Your cart is empty</p>
              <p className="text-sm mt-1">Browse products and add items to get started</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="bg-gray-50 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2 gap-2">
                <div className="flex-grow min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${catBadge[item.category] || 'bg-gray-100 text-gray-700'}`}>{item.category}</span>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors text-sm font-medium flex-shrink-0 mt-0.5" title="Remove">Remove</button>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="w-8 h-8 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-100 disabled:opacity-40 flex items-center justify-center">−</button>
                  <span className="w-8 text-center font-semibold text-gray-800">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-lg border border-gray-200 text-gray-600 font-bold hover:bg-gray-100 flex items-center justify-center">+</button>
                </div>
                <span className="font-bold text-indigo-600">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-gray-100 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">Subtotal</span>
              <span className="text-xl font-black text-indigo-600">₹{cartTotal.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors">
              Place Order
            </button>
            <button onClick={clearCart} className="w-full text-sm text-red-500 hover:text-red-700 font-medium py-1">
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
