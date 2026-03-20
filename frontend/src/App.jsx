import React, { useState, useEffect } from 'react';
import { useItems } from './hooks/useItems';
import Loader from './components/Loader';
import SearchBar from './components/SearchBar';
import ItemCard from './components/ItemCard';
import Pagination from './components/Pagination';
import StatsBar from './components/StatsBar';
import ItemModal from './components/ItemModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import { useCart } from './context/CartContext';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://paginated-api-backend.onrender.com';

export default function App() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState('asc');
  const [categories, setCategories] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const { cartCount, wishlist } = useCart();

  useEffect(() => {
    fetch(`${BASE_URL}/api/categories`).then(r => r.json()).then(d => {
      if (Array.isArray(d)) setCategories(d);
    }).catch(() => {});
  }, []);

  const { items, pagination, loading, error } = useItems({ page, limit, search, category, sortBy, order });

  useEffect(() => {
    document.title = `ItemHub | Page ${pagination.currentPage || 1} of ${pagination.totalPages || 1} — ${pagination.totalItems || 0} items found`;
  }, [pagination]);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleCategory = (e) => { setCategory(e.target.value); setPage(1); };
  const handleSort = (e) => { setSortBy(e.target.value); setPage(1); };
  const handleOrder = () => { setOrder(o => o === 'asc' ? 'desc' : 'asc'); setPage(1); };
  const handleLimit = (e) => { setLimit(Number(e.target.value)); setPage(1); };
  const clearFilters = () => { setSearch(''); setCategory(''); setSortBy('name'); setOrder('asc'); setPage(1); };
  const hasActiveFilters = search || category;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex flex-col">
      <div className="max-w-7xl mx-auto px-4 py-8 w-full flex-grow">

        {/* Header */}
        <header className="mb-8 pb-6 border-b border-indigo-100">
          <div className="flex items-center justify-between">
            <div className="flex-grow text-center">
              <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                ItemHub
              </h1>
              <p className="text-gray-500 font-medium">Browse 200+ products — search, filter, and sort in real time</p>
            </div>
            {/* Cart & Wishlist buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setWishlistOpen(true)}
                className="relative cursor-pointer p-2 rounded-xl hover:bg-red-50 transition-colors"
                aria-label="Open saved items"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {wishlist.length > 99 ? '99+' : wishlist.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="relative cursor-pointer p-2 rounded-xl hover:bg-indigo-50 transition-colors"
                aria-label="Open cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" /></svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Stats */}
        <StatsBar pagination={pagination} />

        {/* Controls Bar */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8 border border-gray-100 space-y-4">
          <SearchBar value={search} onChange={handleSearch} resultCount={pagination.totalItems} />
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0 min-w-[140px]">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</label>
              <select value={category} onChange={handleCategory} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 outline-none bg-white cursor-pointer">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-grow sm:flex-grow-0 min-w-[130px]">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Sort By</label>
              <select value={sortBy} onChange={handleSort} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 outline-none bg-white cursor-pointer">
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Order</label>
              <button onClick={handleOrder} className="border border-gray-200 rounded-lg px-4 py-2 text-sm hover:bg-gray-50 transition-colors bg-white font-medium focus:ring-2 focus:ring-indigo-400 outline-none">
                {order === 'asc' ? '↑ Asc' : '↓ Desc'}
              </button>
            </div>
            <div className="flex flex-col gap-1 ml-auto">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Per Page</label>
              <select value={limit} onChange={handleLimit} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 outline-none bg-white cursor-pointer">
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 items-center pt-2 border-t border-gray-50">
              <span className="text-xs font-semibold text-gray-500">Active:</span>
              {search && (
                <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">
                  Search: "{search}" <button onClick={() => { setSearch(''); setPage(1); }} className="hover:text-indigo-900 font-bold">✕</button>
                </span>
              )}
              {category && (
                <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                  {category} <button onClick={() => { setCategory(''); setPage(1); }} className="hover:text-purple-900 font-bold">✕</button>
                </span>
              )}
              <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-700 font-medium ml-2">Clear All</button>
            </div>
          )}
        </div>

        {/* Content */}
        {error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-100 text-center shadow-sm">
            ⚠️ An error occurred: {error}
          </div>
        ) : loading && items.length === 0 ? (
          <Loader count={6} />
        ) : items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="text-gray-300 text-5xl font-thin mb-4">—</div>
            <h3 className="text-xl font-bold text-gray-800">No products found</h3>
            <p className="text-gray-500 mt-2">Try a different search term or clear the active filters</p>
            <button onClick={clearFilters} className="mt-6 px-6 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-opacity duration-300 ${loading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
            {items.map(item => <ItemCard key={item.id} item={item} onViewDetails={setSelectedItem} />)}
          </div>
        )}

        {items.length > 0 && <Pagination pagination={pagination} onPageChange={setPage} />}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6 text-center">
        <p className="text-gray-700 font-semibold mb-2">ItemHub — REST API + Pagination Demo</p>
        <p className="text-gray-500 text-sm mb-3">Built with Node.js, Express, React & Tailwind CSS</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['Node.js', 'Express', 'React', 'REST API'].map(t => (
            <span key={t} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold border border-gray-200">{t}</span>
          ))}
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <WishlistDrawer open={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </div>
  );
}
