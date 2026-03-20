import React from 'react';

export default function StatsBar({ pagination }) {
  if (!pagination) return null;
  const stats = [
    { label: "Total Items", value: pagination.totalItems },
    { label: "Current Page", value: pagination.currentPage },
    { label: "Total Pages", value: pagination.totalPages },
    { label: "Items/Page", value: pagination.itemsPerPage }
  ];
  return (
    <div className="flex flex-wrap gap-3 my-4 justify-center sm:justify-start">
      {stats.map((s, i) => (
        <div key={i} className="bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-100 text-center flex-grow sm:flex-grow-0 min-w-[120px]">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{s.label}</div>
          <div className="text-xl font-bold text-indigo-600">{s.value || 0}</div>
        </div>
      ))}
    </div>
  );
}
