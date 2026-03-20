import React from 'react';

export default function Loader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl shadow-md border border-gray-100 border-t-4 border-t-gray-200 p-5 flex flex-col gap-3">
          <div className="flex justify-between">
            <div className="w-20 h-6 rounded-full animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"></div>
            <div className="w-16 h-6 rounded-full animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"></div>
          </div>
          <div className="h-6 rounded animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 w-3/4"></div>
          <div className="space-y-2 flex-grow min-h-[40px]">
            <div className="h-4 rounded animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 w-full"></div>
            <div className="h-4 rounded animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 w-2/3"></div>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-gray-50">
            <div className="w-20 h-7 rounded animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"></div>
            <div className="w-24 h-5 rounded animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"></div>
          </div>
          <div className="w-full h-9 rounded-lg animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200"></div>
        </div>
      ))}
    </div>
  );
}
