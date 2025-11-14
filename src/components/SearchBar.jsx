import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <label className="flex-1">
      <span className="sr-only">Buscar normas</span>
      <input
        aria-label="Buscar normas por título o categoría"
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Buscar norma o categoría..."
        className="w-full p-2 border rounded"
      />
    </label>
  );
}
