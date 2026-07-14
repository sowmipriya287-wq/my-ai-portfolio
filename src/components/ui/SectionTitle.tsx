import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div style={{ textAlign: 'center', maxWidth: '36rem', margin: '0 auto 3rem auto' }}>
      <h2 style={{ fontSize: '2.25rem', fontWeight: 700, color: '#ffffff', margin: '0 0 0.5rem 0' }}>{title}</h2>
      {subtitle && <p style={{ color: '#94a3b8', fontSize: '1.125rem', margin: 0 }}>{subtitle}</p>}
    </div>
  );
};
