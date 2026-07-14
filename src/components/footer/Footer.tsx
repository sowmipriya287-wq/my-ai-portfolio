import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/20 border-t border-white/40 py-8 text-center text-xs text-slate-500 font-bold uppercase tracking-wider backdrop-blur-sm">
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} AION Operating System. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
