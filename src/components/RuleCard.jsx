import React, { useState } from 'react';

export default function RuleCard({ rule, onToggle }) {
  const [compliant, setCompliant] = useState(!!rule.compliant);

  const handleToggle = () => {
    const next = !compliant;
    setCompliant(next);
    if (typeof onToggle === 'function') onToggle(rule.id, next);
  };

  return (
    <article className="border rounded p-3 flex flex-col sm:flex-row sm:justify-between" aria-labelledby={`rule-${rule.id}`}>
      <div>
        <h3 id={`rule-${rule.id}`} className="font-semibold">{rule.title}</h3>
        <p className="text-xs text-gray-500">{rule.category}</p>
        <p className="mt-2 text-sm">{rule.description}</p>
      </div>

      <div className="mt-3 sm:mt-0 sm:ml-4 flex flex-col items-start sm:items-end">
        <button
          aria-pressed={compliant}
          onClick={handleToggle}
          className={`px-3 py-1 rounded ${compliant ? 'bg-green-600 text-white' : 'border'}`}
        >
          {compliant ? 'Completado ✅' : 'Marcar como cumplida'}
        </button>
        <small className="text-xs text-gray-500 mt-2">ID: {rule.id}</small>
      </div>
    </article>
  );
}
