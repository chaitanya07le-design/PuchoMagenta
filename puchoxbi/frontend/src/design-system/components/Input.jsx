import React from 'react';

const Input = ({ label, icon, error, required, className = '', ...props }) => (
  <div className={className}>
    {label && (
      <label className="block mb-1.5 text-xs font-bold text-gray-700">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
      )}
      <input
        className={`
          w-full h-10 ${icon ? 'pl-10' : 'pl-3'} pr-3 rounded-lg border border-gray-200 bg-gray-50
          text-sm text-gray-800 placeholder-gray-400
          focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primaryLight/30
          transition-all duration-200
          ${error ? 'border-red-300' : ''}
        `}
        {...props}
      />
    </div>
    {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
  </div>
);

export default Input;
