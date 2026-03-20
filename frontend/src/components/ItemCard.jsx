import React from 'react';

export default function ItemCard({ item, onViewDetails }) {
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
    return (
      <span className="text-yellow-400 text-sm tracking-wide">
        {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(empty)}
        <span className="text-gray-500 text-xs ml-1">{rating.toFixed(1)}</span>
      </span>
    );
  };

  const stockBadge = item.stock > 10
    ? <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700 font-medium">In Stock</span>
    : item.stock > 0
    ? <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700 font-medium">Only {item.stock} left</span>
    : <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700 font-medium">Out of Stock</span>;

  return (
    <div className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-5 flex flex-col gap-3 border border-gray-100 border-t-4 ${s.border}`}>
      <div className="flex justify-between items-start">
        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${s.badge}`}>{item.category}</span>
        {stockBadge}
      </div>
      <h3 className="text-gray-900 font-bold text-lg line-clamp-1" title={item.name}>{item.name}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 flex-grow min-h-[40px]">{item.description}</p>
      <div className="flex justify-between items-center pt-3 border-t border-gray-50">
        <div className="text-indigo-600 font-bold text-xl">₹{item.price.toFixed(2)}</div>
        <div>{renderStars(item.rating)}</div>
      </div>
      <button
        onClick={() => onViewDetails && onViewDetails(item)}
        className="w-full mt-1 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-medium hover:bg-indigo-600 hover:text-white transition-all duration-200 cursor-pointer"
      >View Details</button>
    </div>
  );
}
