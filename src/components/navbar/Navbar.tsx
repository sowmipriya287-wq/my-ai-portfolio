import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeConfig } from '../../context/ThemeConfigContext';
import { useViewConfig } from '../../context/ViewConfigContext';
import type { ActiveView } from '../../context/ViewConfigContext';
import { AmbientSound } from '../common/AmbientSound';

export const Navbar: React.FC = () => {
  const { config } = useThemeConfig();
  const { activeView, setActiveView } = useViewConfig();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu toggle

  const getPresetLabel = (presetName: string) => {
    switch (presetName) {
      case 'morning': return 'Morning Aura';
      case 'afternoon': return 'Noon Breeze';
      case 'night': return 'Vesper Light';
      case 'spring-bloom': return 'Spring Bloom';
      case 'cyber-sunset': return 'Sunset Glare';
      case 'aurora-borealis': return 'Aurora Glow';
      default: return presetName;
    }
  };

  const navItems: { label: string; view: ActiveView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'About', view: 'about' },
    { label: 'Skills', view: 'skills' },
    { label: 'Projects', view: 'projects' },
    { label: 'Timeline', view: 'timeline' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-5xl z-50 glassmorphism rounded-full px-5 py-3 border border-white/60 shadow-glass backdrop-blur-md">
        <div className="flex justify-between items-center w-full">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse relative">
              <span className="absolute -inset-1 rounded-full border border-indigo-400 animate-ping opacity-60" />
            </div>
            <span className="font-heading text-xl font-black tracking-widest text-text-main">
              AION
            </span>
          </div>

          {/* Center: System Status Pill */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1 bg-white/40 border border-white/70 rounded-full text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span>Core: {getPresetLabel(config.preset)}</span>
          </div>

          {/* Navigation links & hamburger / audio */}
          <div className="flex items-center gap-3 sm:gap-6">
            
            {/* Desktop Navigation Links */}
            <div className="hidden sm:flex items-center gap-1 font-heading text-[13px] font-black uppercase tracking-wider text-text-muted relative">
              {navItems.map((item) => {
                const isActive = activeView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => handleNavClick(item.view)}
                    className={`px-4 py-2 rounded-full relative cursor-pointer transition-colors duration-300 ${
                      isActive ? 'text-indigo-600 font-extrabold' : 'hover:text-indigo-500 text-slate-500'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-white/60 border border-white/80 rounded-full -z-10 shadow-sm"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Audio synthesizer controller */}
            <div className="flex items-center gap-2">
              <AmbientSound />
            </div>

            {/* Mobile Hamburger toggle button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex sm:hidden flex-col gap-1.5 justify-center items-center w-8 h-8 rounded-full border border-white/80 bg-white/40 shadow-sm relative cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <span className={`w-4 h-0.5 bg-slate-700 transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-1' : ''}`} />
              <span className={`w-4 h-0.5 bg-slate-700 transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-4 h-0.5 bg-slate-700 transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : ''}`} />
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col justify-center items-center p-8 sm:hidden"
          >
            {/* Grid line accent */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.015)_1.5px,transparent_1.5px)] [background-size:32px_32px] pointer-events-none" />

            <div className="flex flex-col gap-6 text-center w-full max-w-sm relative z-10">
              <span className="font-heading text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-2">
                AION OS // NAVIGATION PORTAL
              </span>
              
              {navItems.map((item, idx) => {
                const isActive = activeView === item.view;
                return (
                  <motion.button
                    key={item.view}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleNavClick(item.view)}
                    className={`font-heading text-2xl font-black uppercase tracking-wider py-2 relative cursor-pointer block ${
                      isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div 
                        layoutId="mobileActiveIndicator"
                        className="w-8 h-1 bg-indigo-600 mx-auto mt-1 rounded-full"
                      />
                    )}
                  </motion.button>
                );
              })}

              <button 
                onClick={() => setIsOpen(false)}
                className="mt-8 text-xs font-black uppercase tracking-widest text-slate-400 border border-slate-200 rounded-full px-6 py-2.5 bg-white shadow-sm self-center hover:bg-slate-50 cursor-pointer"
              >
                Close Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
