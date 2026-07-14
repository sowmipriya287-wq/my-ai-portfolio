import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Container } from '../ui/Container';

interface TimelineStage {
  stage: string;
  title: string;
  description: string;
  techs: string[];
  status: string;
  color: string;
  bgGlow: string;
}

export const UniverseTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const stages: TimelineStage[] = [
    {
      stage: 'Stage 01 // Synthesizing',
      title: 'Neural Foundations & Cognitive Architectures',
      description: 'Synthesizing transformer vector models, semantic context weights, high-dimensional embeddings, and custom PL/SQL transactional structures.',
      techs: ['Transformer Weights', 'Context Embeddings', 'Vector Search Matrices'],
      status: 'VERIFIED',
      color: '#6366F1',
      bgGlow: 'rgba(238, 242, 255, 0.75)'
    },
    {
      stage: 'Stage 02 // Orchestrating',
      title: 'Interface Orchestration Engines',
      description: 'Developing reactive rendering subsystems, client environment metrics hooks, and virtual GPU-accelerated canvas matrices.',
      techs: ['React 19 Server API', 'State Flow Hooks', 'Interpolated Layouts'],
      status: 'ONLINE',
      color: '#06B6D4',
      bgGlow: 'rgba(236, 254, 255, 0.75)'
    },
    {
      stage: 'Stage 03 // Distributing',
      title: 'Asynchronous Distributed Cloud Systems',
      description: 'Orchestrating serverless edge runtimes, CloudFront CDNs, IAM security policies, and automated Docker release containers.',
      techs: ['Vercel Edge Layers', 'AWS Serverless Lambda', 'CI/CD Pipeline Sweeps'],
      status: 'DELEGATED',
      color: '#10B981',
      bgGlow: 'rgba(236, 253, 245, 0.75)'
    },
    {
      stage: 'Stage 04 // Syncing',
      title: 'Human-AI Interface Synchronization',
      description: 'Binding high-fidelity audio streams and framer-motion physical springs to live model response variables in real-time.',
      techs: ['Web Audio Channels', 'Framer Spring Dynamics', 'Biometric SVGs'],
      status: 'SYNCING',
      color: '#EC4899',
      bgGlow: 'rgba(255, 241, 242, 0.75)'
    },
    {
      stage: 'Stage 05 // Evolving',
      title: 'Autonomous System Evolve Loops',
      description: 'Architecting self-correcting agentic compiler runtimes that analyze diagnostic logs and optimize codebases.',
      techs: ['Autonomous Agents', 'Self-Healing Compiles', 'AION Core'],
      status: 'ROADMAP',
      color: '#F97316',
      bgGlow: 'rgba(255, 237, 213, 0.75)'
    }
  ];

  // Track scroll progress for drawing the line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
  });

  return (
    <section id="timeline" ref={containerRef} className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.015)_1.5px,transparent_1.5px)] [background-size:40px_40px] pointer-events-none" />

      <Container>
        
        {/* Title block */}
        <div className="text-center max-w-2xl mx-auto mb-20 relative z-10">
          <span className="font-heading text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-4 block">
            Module 04 // Learning Engine
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none mb-6">
            Universe <span className="font-serif italic font-medium text-indigo-600/90">Path</span> Timeline
          </h2>
          <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold">
            Chronological milestones transformed into execution checkpoints. Watch the straight timeline pathway draw dynamically as you scroll.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto min-h-[960px] z-10">
          
          {/* 1. Behind-the-scenes Wavy Vertical Line Path (Snakes smoothly left/right) */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <svg 
              className="w-full h-full" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background fine track wavy line */}
              <path 
                d="M 50,0 Q 60,5 50,10 T 50,30 T 50,50 T 50,70 T 50,90 Q 40,95 50,100"
                stroke="rgba(99, 102, 241, 0.15)" 
                strokeWidth="0.8" 
              />
              
              {/* Dynamic scroll progress overlay wavy line */}
              <motion.path 
                d="M 50,0 Q 60,5 50,10 T 50,30 T 50,50 T 50,70 T 50,90 Q 40,95 50,100"
                stroke="url(#timelineGradLine)" 
                strokeWidth="1.4" 
                style={{
                  pathLength: smoothScroll
                }}
              />

              <defs>
                <linearGradient id="timelineGradLine" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="30%" stopColor="#06B6D4" />
                  <stop offset="70%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Timeline Node cards */}
          <div className="relative flex flex-col gap-16">
            {stages.map((stage, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className={`flex flex-col md:flex-row items-center justify-between w-full relative z-10 ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  
                  {/* Card wrapper */}
                  <div className="w-full md:w-[45%] px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="glassmorphism p-8 rounded-3xl border border-white/70 shadow-glass relative group overflow-hidden"
                    >
                      {/* Sweep Shine */}
                      <div className="animate-glass-sweep" />

                      {/* Status Tag */}
                      <span 
                        className="absolute top-4 right-4 text-[8px] font-black tracking-widest px-2.5 py-0.5 rounded-full border shadow-sm"
                        style={{
                          backgroundColor: stage.bgGlow,
                          color: stage.color,
                          borderColor: `${stage.color}25`
                        }}
                      >
                        {stage.status}
                      </span>

                      {/* Stage Tagline */}
                      <span 
                        className="text-[10px] font-black uppercase tracking-widest mb-3 block"
                        style={{ color: stage.color }}
                      >
                        {stage.stage}
                      </span>

                      {/* Title */}
                      <h4 className="font-heading text-xl sm:text-2xl font-black text-slate-800 mb-3">
                        {stage.title}
                      </h4>

                      {/* Description */}
                      <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold mb-6">
                        {stage.description}
                      </p>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/50">
                        {stage.techs.map((tech) => (
                          <span 
                            key={tech}
                            className="px-3 py-1 text-[9px] font-black uppercase tracking-wider bg-white border border-white/80 rounded-lg text-slate-600 shadow-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Glowing Corner Accents */}
                      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-slate-200/50 rounded-tl-3xl" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-slate-200/50 rounded-br-3xl" />

                    </motion.div>
                  </div>

                  {/* Center Dot connector (sitting on the straight path) */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 flex items-center justify-center z-20 pointer-events-none hidden md:flex">
                    <motion.div 
                      className="w-5 h-5 rounded-full bg-white border-2 shadow-glow flex items-center justify-center relative"
                      style={{ borderColor: stage.color }}
                      whileHover={{ scale: 1.3 }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full block" style={{ backgroundColor: stage.color }} />
                      
                      {/* Orbiting visual pulse ring effect */}
                      <span 
                        className="absolute -inset-2 rounded-full border border-indigo-400/20 animate-ping"
                        style={{ borderColor: `${stage.color}40` }}
                      />
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column to force left/right grid on desktop */}
                  <div className="hidden md:block w-[45%]" />
                  
                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
};

export default UniverseTimeline;
