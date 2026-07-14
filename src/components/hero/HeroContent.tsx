import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { InteractiveHumanoid } from './InteractiveHumanoid';

export const HeroContent: React.FC = () => {
  // Editorial mixed fonts structure for the AI OS Laboratory theme
  const words = [
    { text: 'Accessing', isSerif: false },
    { text: 'AION', isSerif: true },
    { text: 'Core', isSerif: false },
    { text: 'neural', isSerif: true },
    { text: 'laboratory', isSerif: false },
    { text: 'systems', isSerif: true },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: '80%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl mx-auto px-6 py-20 items-center relative z-10">
      
      {/* Left side: Premium Text and CTAs (Columns: 7 of 12) */}
      <div className="lg:col-span-7 flex flex-col items-start text-left">
        
        {/* Animated System Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/40 border border-white/70 rounded-full text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-6 shadow-sm"
        >
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          AION_SYS: ONLINE // UNIT_01 READY
        </motion.div>

        {/* Editorial Heading - Outfit & Playfair Display Mix */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-text-main leading-[1.08] mb-8 flex flex-wrap gap-x-3 gap-y-1.5"
        >
          {words.map((w, idx) => (
            <span key={idx} className="overflow-hidden inline-block pb-1">
              <motion.span
                variants={wordVariants}
                className={`inline-block ${
                  w.isSerif
                    ? 'font-serif italic font-medium text-indigo-600/90'
                    : 'text-slate-800'
                }`}
              >
                {w.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.0, ease: [0.16, 1, 0.3, 1] as any }}
          className="font-body text-base sm:text-lg md:text-xl text-text-muted leading-relaxed mb-10 max-w-2xl font-semibold"
        >
          Initialize the AION Laboratory Console. Below lies a simulated suite of cognitive modules—mapping memory banks, neural skills orbital models, and vector archives executing directly on serverless edge nodes.
        </motion.p>

        {/* Dynamic Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1.0 }}
          className="flex flex-wrap gap-4"
        >
          <Button
            variant="primary"
            className="px-8 py-3.5 rounded-full font-heading text-sm font-black uppercase tracking-widest bg-gradient-to-r from-indigo-400 to-cyan-400 text-white shadow-soft hover:shadow-glow hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer border border-white/20"
            onClick={() => {
              const el = document.getElementById('about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Initialize Modules
          </Button>

          <Button
            variant="outline"
            className="px-8 py-3.5 rounded-full font-heading text-sm font-black uppercase tracking-widest border border-white/60 bg-white/40 text-slate-700 hover:bg-white/60 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-soft"
            onClick={() => {
              const el = document.getElementById('ai-console');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Execute Diagnostics
          </Button>
        </motion.div>

      </div>

      {/* Right side: Interactive Humanoid Assistant (Columns: 5 of 12) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-5 flex justify-center items-center"
      >
        <InteractiveHumanoid />
      </motion.div>

    </div>
  );
};

export default HeroContent;
