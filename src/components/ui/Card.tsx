import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', style = {}, ...props }) => {
  return (
    <div
      className={`bg-surface border border-border-custom rounded-custom-sm p-6 shadow-soft transition-all duration-300 ${className}`}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};
