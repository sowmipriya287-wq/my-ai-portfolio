import React from 'react';

interface RevealProps {
  children: React.ReactNode;
}

export const Reveal: React.FC<RevealProps> = ({ children }) => {
  return <div>{children}</div>;
};
