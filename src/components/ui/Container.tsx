import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Container: React.FC<ContainerProps> = ({ children, style = {} }) => {
  return (
    <div 
      style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '0 1rem',
        ...style
      }}
    >
      {children}
    </div>
  );
};
