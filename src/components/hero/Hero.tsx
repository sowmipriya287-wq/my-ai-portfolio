import React from 'react';
import { motion } from 'framer-motion';
import { HeroContent } from './HeroContent';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-transparent overflow-hidden"
      style={{ width: '100%' }}
    >
      {/* Hero content and layout elements */}
      <HeroContent />

      {/* Animated Scroll Down Indicator Clue */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => {
          const el = document.getElementById('about');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
      >
        <span className="font-mono text-[9px] font-black text-slate-400 uppercase tracking-widest group-hover:text-indigo-500 transition-colors duration-300 select-none">
          Scroll to Ingest Modules
        </span>
        
        {/* Animated Mouse Capsule Outline */}
        <div className="w-5.5 h-9 rounded-full border-2 border-slate-300 group-hover:border-indigo-400 transition-colors duration-300 flex justify-center p-1 relative bg-white/25 shadow-sm">
          <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{
              repeat: Infinity,
              duration: 1.6,
              ease: "easeInOut"
            }}
            className="w-1.5 h-1.5 rounded-full bg-indigo-500"
          />
        </div>
      </motion.div>

      {/* Subtle background luxury blur reflection */}
      <div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none blur-3xl opacity-30 -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(165, 180, 252, 0.4) 0%, rgba(255, 255, 255, 0) 70%)',
        }}
      />
    </section>
  );
};

export default Hero;
