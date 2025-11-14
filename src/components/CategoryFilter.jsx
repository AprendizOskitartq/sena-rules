import React from 'react';

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label>
      <span className="sr-only">Filtrar por categoría</span>
      <select aria-label="Filtrar por categoría" value={value} onChange={e => onChange(e.target.value)} className="p-2 border rounded">
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </label>
  );
}
