import React, { useState } from "react";
import './App.css'
import initialRules from "./data/rules";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import CompliantCounter from "./components/CompliantCounter";
import ProgressBar from "./components/ProgressBar";
import RuleList from "./components/RuleList";
import Footer from "./components/Footer";

// SENA Rules — mini SPA single-file starter
// Put this file as src/App.jsx in a Vite + React project (or paste into your editor).
// Quick setup:
// 1) npm create vite@latest sena-rules -- --template react
// 2) cd sena-rules && npm install
// 3) Replace src/App.jsx with this file, then npm run dev

/*
Features included:
- Header, SearchBar, RuleList, RuleCard
- CategoryFilter, CompliantCounter, ProgressBar (3 extra components)
- useState for search and global compliant count
- Accessible attributes (aria-labels and aria-pressed)
- Simple responsive/Tailwind-friendly classes (optional)
*/

// `initialRules` ahora se importa desde `src/data/rules.js`

export default function App() {
  const [rules, setRules] = useState(initialRules.map(r => ({ ...r, compliant: false })));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(initialRules.map(r => r.category)))];

  const toggleCompliant = (id, nextState) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, compliant: typeof nextState === 'boolean' ? nextState : !r.compliant } : r));
  };

  const compliantCount = rules.filter(r => r.compliant).length;

  const filtered = rules.filter(r => {
    const matchesQuery = r.title.toLowerCase().includes(query.toLowerCase()) || r.category.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" ? true : r.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <main className="min-h-screen p-4 max-w-3xl mx-auto font-sans">
      <Header />

      <div className="mt-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter categories={categories} value={category} onChange={setCategory} />
        </div>

        <div className="flex gap-3 items-center">
          <CompliantCounter count={compliantCount} total={rules.length} />
          <ProgressBar count={compliantCount} total={rules.length} />
        </div>

        <RuleList rules={filtered} onToggle={toggleCompliant} />

        {filtered.length === 0 && (
          <div role="status" className="mt-4 text-center text-sm text-gray-600">No hay resultados</div>
        )}
      </div>

      <Footer />
    </main>
  );
}
  // Component implementations moved to `src/components/`.
