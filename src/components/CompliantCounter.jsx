import React from 'react';

export default function CompliantCounter({ count, total }) {
  return (
    <div aria-live="polite" className="text-sm">
      Completadas: <strong>{count}</strong> / {total}
    </div>
  );
}
