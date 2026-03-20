import React, { useEffect, useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastContainer';

export default function ItemModal({ item, onClose }) {
  const [visible, setVisible] = useState(false);
  const [cartFlash, setCartFlash] = useState(false);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, cartQuantity } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    if (item) requestAnimationFrame(() => setVisible(true));
  }, [item]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = item ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [item]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  const handleAddToCart = () => {
    addToCart(item);
    addToast(`${item.name} added to cart`, 'success');
    setCartFlash(true);
    setTimeout(() => setCartFlash(false), 2000);
  };

  const handleWishlist = () => {
    if (isInWishlist(item.id)) {
      removeFromWishlist(item.id);
      addToast('Removed from wishlist', 'info');
    } else {
      addToWishlist(item);
      addToast('Added to wishlist', 'success');
    }
  };

  const reviewCount = useMemo(() => Math.floor(Math.random() * 451) + 50, [item?.id]);
  const inWishlist = item ? isInWishlist(item.id) : false;
  const qty = item ? cartQuantity(item.id) : 0;

  if (!item) return null;

  const catStyles = {
    Electronics: { badge: 'bg-blue-100 text-blue-800', border: 'border-t-blue-400' },
    Books:       { badge: 'bg-purple-100 text-purple-800', border: 'border-t-purple-400' },
    Clothing:    { badge: 'bg-pink-100 text-pink-800', border: 'border-t-pink-400' },
    Home:        { badge: 'bg-orange-100 text-orange-800', border: 'border-t-orange-400' },
    Sports:      { badge: 'bg-green-100 text-green-800', border: 'border-t-green-400' },
    Beauty:      { badge: 'bg-rose-100 text-rose-800', border: 'border-t-rose-400' },
  };
  const s = catStyles[item.category] || { badge: 'bg-gray-100 text-gray-800', border: 'border-t-gray-400' };

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.3;
    const empty = 5 - full - (half ? 1 : 0);
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  };

  const stockInfo = item.stock > 10
    ? { cls: 'bg-green-100 text-green-700', text: 'In Stock' }
    : item.stock > 0
    ? { cls: 'bg-yellow-100 text-yellow-700', text: 'Low Stock' }
    : { cls: 'bg-red-100 text-red-700', text: 'Out of Stock' };

  const formattedDate = new Date(item.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ${visible ? 'bg-black/50 backdrop-blur-sm' : 'bg-transparent'}`}
      onClick={handleClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto transition-all duration-200 ${visible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'} border-t-4 ${s.border}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end p-4 pb-0">
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-700 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">✕</button>
        </div>

        <div className="px-6 pb-6 space-y-4">
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${s.badge}`}>{item.category}</span>
          <h2 className="text-2xl font-bold text-gray-900">{item.name}</h2>
          <p className="text-gray-600 leading-relaxed">{item.description}</p>
          <hr className="border-gray-100" />

          <div className="text-3xl font-black text-indigo-600">₹{item.price.toFixed(2)}</div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-yellow-400 text-lg tracking-wide">{renderStars(item.rating)}</span>
            <span className="text-gray-700 font-semibold text-sm">{item.rating.toFixed(1)}</span>
            <span className="text-gray-400 text-sm">({reviewCount} ratings)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${stockInfo.cls}`}>{stockInfo.text}</span>
            <span className="text-gray-500 text-sm">{item.stock} units available</span>
          </div>

          <hr className="border-gray-100" />

          <div className="grid grid-cols-2 gap-3 text-sm">
            {[['Category', item.category], ['Product ID', `#${String(item.id).padStart(4, '0')}`], ['Listed On', formattedDate], ['Condition', 'Brand New']].map(([label, value]) => (
              <div key={label} className="bg-gray-50 rounded-lg px-3 py-2">
                <div className="text-gray-400 text-xs uppercase tracking-wide">{label}</div>
                <div className="text-gray-800 font-semibold mt-0.5">{value}</div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`flex-grow py-3 rounded-xl font-semibold transition-all duration-200 text-sm ${cartFlash ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
            >
              {cartFlash ? `Added to cart${qty > 0 ? ` (qty: ${qty + 1})` : ''}` : 'Add to Cart'}
            </button>
            <button
              onClick={handleWishlist}
              className={`px-6 py-3 rounded-xl border-2 font-semibold transition-all duration-200 text-sm ${inWishlist ? 'border-red-300 text-red-500 bg-red-50' : 'border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-500'}`}
            >
              {inWishlist ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
