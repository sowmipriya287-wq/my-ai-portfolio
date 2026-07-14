import React from 'react';
import { motion } from 'framer-motion';

export const TrustedCompanies: React.FC = () => {
  const techLogos = [
    {
      name: 'OpenAI',
      svg: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M21.7 11.2c-.3-.7-.9-1.2-1.6-1.5.1-.3.2-.6.2-1 0-1.7-1.4-3.1-3.1-3.1-.6 0-1.1.2-1.6.5-.4-.9-1.3-1.5-2.4-1.5-1.5 0-2.8 1.1-3 2.6-.6-.4-1.3-.6-2-.6-1.7 0-3.1 1.4-3.1 3.1 0 .3.1.6.2.9C4.6 11 4 11.7 4.1 12.5c.1.7.6 1.3 1.3 1.5-.1.3-.2.7-.2 1 0 1.7 1.4 3.1 3.1 3.1.6 0 1.2-.2 1.6-.5.4.9 1.3 1.5 2.4 1.5 1.5 0 2.8-1.1 3-2.6.6.4 1.3.6 2 .6 1.7 0 3.1-1.4 3.1-3.1 0-.3-.1-.6-.2-.9.7-.3 1.3-1 1.2-1.8-.1-.8-.6-1.4-1.3-1.6zm-8.8 6.5c-.8.5-1.8.3-2.3-.5L6.3 10.9V13c0 1 .8 1.8 1.8 1.8h2.3l4.3-2.5-1.8-4.6zm-1.8-8.9c-.8.5-1.8.3-2.3-.5l4.3-7.5h2.1c1 0 1.8.8 1.8 1.8V9l-4.3-2.5-1.6 8zm4.3-2.4c0-.9-.8-1.6-1.8-1.6h-2.3L8.8 7.3l1.8 4.6 4.3-2.5V7.4zM8.1 12.6l4.3-2.5 1.8 4.6c.8-.5 1.8-.3 2.3.5l-4.3 7.5h-2.1c-1 0-1.8-.8-1.8-1.8v-8.3zm10-2.2c0-1-.8-1.8-1.8-1.8h-2.3l-4.3 2.5 1.8 4.6.5-.3c.8-.5 1.8-.3 2.3.5l3.8-6.5z" />
        </svg>
      ),
    },
    {
      name: 'Stripe',
      svg: (
        <svg viewBox="0 0 24 24" width="60" height="24" fill="currentColor">
          <path d="M13.962 10.3c0-1.8-.75-2.85-2.85-2.85-1.2 0-2.4.45-3 1.05l.6 2.25c.6-.45 1.35-.75 2.1-.75.75 0 1.05.3 1.05.75 0 1.2-3.75 1.05-3.75 3.75 0 2.25 1.5 3.3 3.45 3.3.9 0 2.1-.3 2.7-.9l-.6-2.1c-.6.3-1.2.6-1.8.6-.6 0-.9-.3-.9-.75.1-1.65 3.75-1.35 3.75-3.75zm5.55 3.75c0-3-.9-3.75-2.7-3.75-.9 0-2.1.3-2.7.9l.6 2.1c.6-.3 1.2-.6 1.8-.6.6 0 .9.3.9.75 0 1.2-3.75 1.05-3.75 3.75 0 2.25 1.5 3.3 3.45 3.3.9 0 2.1-.3 2.7-.9l-.6-2.1c-.6.3-1.2.6-1.8.6-.6 0-.9-.3-.9-.75.1-1.65 3.75-1.35 3.75-3.75zM8.887 6.4h-2.7V17h2.7V6.4zm22.2 0h-2.7V17h2.7V6.4zm-14.7 0H13.7v10.6h2.7V6.4zM3.937 8.35C3.337 7.75 2.137 7.45.937 7.45L1.537 9.7c.6 0 1.2.3 1.2.75 0 1.2-3.75 1.05-3.75 3.75 0 2.25 1.5 3.3 3.45 3.3.9 0 2.1-.3 2.7-.9l-.6-2.1c-.6.3-1.2.6-1.8.6-.6 0-.9-.3-.9-.75.1-1.65 3.75-1.35 3.75-3.75 0-1.8-.75-2.85-2.85-2.85z" />
        </svg>
      ),
    },
    {
      name: 'Vercel',
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M24 22.525H0L12 1.475L24 22.525Z" />
        </svg>
      ),
    },
    {
      name: 'Apple',
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.51-.64.73-1.2 1.88-1.05 3 .98.08 2.22-.61 2.98-1.45" />
        </svg>
      ),
    },
    {
      name: 'Linear',
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-1.94.69-3.72 1.84-5.12l10.28 10.28c-1.4 1.15-3.18 1.84-5.12 1.84zm5.12-2.91L7.84 6.74C9.24 5.59 11.02 4.9 12.96 4.9c3.95.49 7 3.85 7 7.93 0 1.94-.69 3.72-1.84 5.12z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full bg-white/25 border-b border-white/50 py-8 overflow-hidden relative z-10 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-text-muted mb-6">
          Inspired by High-End AI & Product Design Ecosystems
        </p>

        {/* Animated Marquee Flex Container */}
        <div className="relative flex overflow-x-hidden">
          <motion.div
            className="flex space-x-16 whitespace-nowrap animate-marquee py-2 justify-around w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {techLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-text-muted opacity-40 hover:opacity-100 hover:text-primary transition-all duration-300 cursor-pointer"
              >
                {logo.svg}
                <span className="font-heading font-medium tracking-tight text-sm">
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
