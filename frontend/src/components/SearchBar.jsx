import React from 'react';

export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="w-full">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </span>
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Search products, brands, categories..."
          className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:border-transparent bg-white shadow-sm text-gray-700 placeholder-gray-400 transition-all"
        />
        {value && (
          <button
            onClick={() => onChange({ target: { value: '' } })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 px-1 font-bold text-lg"
          >✕</button>
        )}
      </div>
      {typeof resultCount === 'number' && (
        <p className="text-xs text-gray-500 mt-2 ml-1"><span className="font-semibold text-indigo-600">{resultCount}</span> products found</p>
      )}
    </div>
  );
}
