import React from 'react';

const colors = {
  applied: 'bg-slate-700/30 text-slate-300 border-slate-600',
  interview: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  offer: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
  warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
};

const Badge = ({ status }) => {
  const statusClass = status ? status.toLowerCase() : 'applied';
  const colorClass = colors[statusClass] || colors.applied;
  
  return (
    <span className={`px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider rounded-md border ${colorClass}`}>
      {status}
    </span>
  );
};

export default Badge;
