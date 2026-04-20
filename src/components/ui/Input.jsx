import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-slate-300 ml-1">{label}</label>}
      <input 
        ref={ref} 
        className={`w-full px-4 py-2.5 bg-slate-900 border rounded-xl text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${error ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-indigo-500'} ${className}`} 
        {...props} 
      />
      {error && <span className="text-xs text-red-400 font-medium ml-1 mt-0.5">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
