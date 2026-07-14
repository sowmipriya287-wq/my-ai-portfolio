import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { Container } from './Container';

interface StatMetric {
  label: string;
  value: number;
  suffix: string;
  description: string;
  color: string;
}

const Counter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1.8 }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, value, {
        duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest).toLocaleString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, motionValue, value, duration]);

  return <span ref={ref}>0</span>;
};

export const Stats: React.FC = () => {
  const metrics: StatMetric[] = [
    {
      label: 'Cognitive Deployments',
      value: 15,
      suffix: '+',
      description: 'Production cognitive environments.',
      color: '#6366F1',
    },
    {
      label: 'Serverless Edge Instances',
      value: 80,
      suffix: '+',
      description: 'Asynchronous routing nodes active.',
      color: '#06B6D4',
    },
    {
      label: 'Architectured Layers',
      value: 12,
      suffix: '+',
      description: 'Multi-stack interface runtimes.',
      color: '#10B981',
    },
    {
      label: 'GPU Core Compiles',
      value: 1200,
      suffix: '+',
      description: 'Optimized semantic network weights.',
      color: '#F97316',
    },
  ];

  return (
    <section className="py-16 bg-transparent relative overflow-hidden">
      
      {/* Background neon visual line */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto relative z-10">
          {metrics.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl border border-white/60 bg-white/20 shadow-glass glassmorphism hover:shadow-soft/80 transition-shadow duration-300 relative group overflow-hidden"
            >
              <div className="animate-glass-sweep" />

              {/* Dynamic color bar indicator */}
              <div
                className="w-12 h-1.5 rounded-full mb-6 animate-pulse"
                style={{ backgroundColor: stat.color }}
              />

              {/* Counter Display */}
              <h3 className="font-heading text-5xl md:text-6xl font-black text-slate-800 tracking-tight mb-3">
                <Counter value={stat.value} />
                <span className="font-black" style={{ color: stat.color }}>{stat.suffix}</span>
              </h3>

              {/* Labels */}
              <p className="font-heading text-xs font-black text-slate-800 uppercase tracking-widest mb-2 leading-tight">
                {stat.label}
              </p>

              {/* Description */}
              <p className="font-body text-xs text-text-muted leading-relaxed font-bold">
                {stat.description}
              </p>

              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-slate-200/50 rounded-tr-3xl" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-slate-200/50 rounded-bl-3xl" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Stats;
