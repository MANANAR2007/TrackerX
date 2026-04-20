import React, { forwardRef } from 'react';

const Select = forwardRef(({ label, options, error, className = '', ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-slate-300 ml-1">{label}</label>}
      <select 
        ref={ref} 
        className={`w-full px-4 py-2.5 bg-slate-900 border rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors appearance-none cursor-pointer ${error ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-indigo-500'} ${className}`} 
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-slate-800 text-slate-200 py-1">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-400 font-medium ml-1 mt-0.5">{error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
