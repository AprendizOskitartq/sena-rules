import React from 'react';

export default function ProgressBar({ count, total }) {
  const pct = total === 0 ? 0 : Math.round((count / total) * 100);
  return (
    <div className="flex-1">
      <div className="w-full bg-gray-200 h-3 rounded overflow-hidden" aria-hidden>
        <div style={{ width: `${pct}%` }} className="h-3 bg-green-500" />
      </div>
      <div className="text-xs text-gray-600 mt-1">Progreso: {pct}%</div>
    </div>
  );
}
