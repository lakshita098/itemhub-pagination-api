import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastContainer';

export default function WishlistDrawer({ open, onClose }) {
  const { wishlist, removeFromWishlist, addToCart } = useCart();
  const { addToast } = useToast();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) requestAnimationFrame(() => setVisible(true));
    else setVisible(false);
  }, [open]);

  const handleMoveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
    addToast(`${item.name} moved to cart`, 'success');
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
    <div className="fixed inset-0 z-50 flex justify-start">
      <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${visible ? 'opacity-40' : 'opacity-0'}`} onClick={onClose} />
      <div className={`relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col transition-transform duration-300 ${visible ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Saved Items ({wishlist.length})</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">✕</button>
        </div>

        <div className="flex-grow overflow-y-auto px-5 py-4 space-y-4">
          {wishlist.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl font-light mb-3">—</p>
              <p className="font-medium">No saved items yet</p>
              <p className="text-sm mt-1">Open any product and click Wishlist to save it here</p>
            </div>
          ) : wishlist.map(item => (
            <div key={item.id} className="bg-gray-50 rounded-xl p-4">
              <div className="flex justify-between items-start gap-2 mb-3">
                <div className="flex-grow min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${catBadge[item.category] || 'bg-gray-100 text-gray-700'}`}>{item.category}</span>
                    <span className="text-indigo-600 font-bold text-sm">₹{item.price.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => { removeFromWishlist(item.id); addToast('Removed from saved items', 'info'); }} className="text-gray-300 hover:text-red-500 transition-colors text-sm font-medium flex-shrink-0">Remove</button>
              </div>
              <button onClick={() => handleMoveToCart(item)} className="w-full py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold hover:bg-indigo-600 hover:text-white transition-all duration-200">
                Move to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
