import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'neutral';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary' }) => {
  const getClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-cyan-50 text-cyan-600 border border-cyan-100';
      case 'neutral':
        return 'bg-slate-100 text-slate-600 border border-slate-200';
      case 'primary':
      default:
        return 'bg-indigo-50 text-indigo-600 border border-indigo-100';
    }
  };

  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${getClasses()}`}
    >
      {children}
    </span>
  );
};
