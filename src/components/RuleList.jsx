import React from 'react';
import RuleCard from './RuleCard';

export default function RuleList({ rules, onToggle }) {
  return (
    <section className="grid gap-3 mt-2">
      {rules.map(rule => (
        <RuleCard key={rule.id} rule={rule} onToggle={onToggle} />
      ))}
    </section>
  );
}
