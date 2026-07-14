import React from 'react';

interface MarqueeDividerProps {
  text: string;
  reverse?: boolean;
}

export const MarqueeDivider: React.FC<MarqueeDividerProps> = ({ text, reverse = false }) => {
  // Add some automated system logs suffix to expand details
  const extendedText = `${text} // CORE_NODE: STABLE // LATENCY: 0.12ms // MEM_MAP: SECURE`;
  const repeatedText = `${extendedText} • `.repeat(4);

  return (
    <div className="w-full bg-white/35 border-t border-b border-white/60 py-3.5 overflow-hidden relative select-none z-10 my-4 backdrop-blur-md shadow-sm">
      
      {/* Super fine neon-gradient center overlay line */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-indigo-500/20 via-cyan-500/40 to-pink-500/20 pointer-events-none" />

      <div className="flex whitespace-nowrap relative z-10">
        <div
          className={`flex text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500/70 gap-6 ${
            reverse ? 'animate-marquee-reverse' : 'animate-marquee'
          }`}
          style={{
            animationDuration: '28s',
          }}
        >
          <span>{repeatedText}</span>
          <span>{repeatedText}</span>
        </div>
      </div>
    </div>
  );
};

export default MarqueeDivider;
