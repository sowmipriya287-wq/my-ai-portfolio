import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-soft border-transparent hover:opacity-95';
      case 'outline':
        return 'border border-white/60 bg-white/30 text-slate-700 hover:bg-white/50 shadow-sm';
      case 'primary':
      default:
        return 'bg-gradient-to-r from-indigo-400 to-cyan-400 text-white shadow-soft hover:shadow-glow hover:opacity-95 border-transparent';
    }
  };

  return (
    <button
      className={`px-6 py-2.5 rounded-full font-heading text-xs font-black uppercase tracking-widest cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 border ${getVariantClass()} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
