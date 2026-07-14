import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="font-heading text-xs font-bold uppercase tracking-wider text-slate-600">
          {label}
        </label>
      )}
      <input
        className="px-4 py-2.5 rounded-xl border border-white/70 bg-white/30 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all font-body font-semibold shadow-sm"
        {...props}
      />
    </div>
  );
};
export default Input;
