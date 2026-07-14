import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';

interface TimelineItem {
  stage: string;
  title: string;
  description: string;
  techs: string[];
  status: string;
}

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const timelineData: TimelineItem[] = [
    {
      stage: 'Learning',
      title: 'Neural Foundations & Agentic Paradigms',
      description: 'Mastering LLM transformer parameters, prompting techniques, vector indexing pipelines, and cognitive agent behaviors.',
      techs: ['OpenAI Realtime', 'Python PyTorch', 'Vector Semantics'],
      status: 'COMPLETED',
    },
    {
      stage: 'Building',
      title: 'High-Fidelity Interface Engineering',
      description: 'Developing high-performance fullstack web portals, responsive layouts, and interactive visual dashboard consoles with React & TS.',
      techs: ['React 19', 'TypeScript', 'Tailwind CSS v4'],
      status: 'ACTIVE WORK',
    },
    {
      stage: 'Deploying',
      title: 'Edge Distribution & DevOps Orchestrations',
      description: 'Containerizing web applications and scaling serverless execution systems directly onto Vercel and AWS EC2 nodes.',
      techs: ['Docker Containers', 'GitHub Actions', 'AWS Lambda'],
      status: 'ACTIVE WORK',
    },
    {
      stage: 'Innovating',
      title: 'Human-AI Collaboration Interfaces',
      description: 'Designing low-latency interactive controls, floating voice assistant tools, and visual orbit graphs for user interfaces.',
      techs: ['Web Audio API', 'Framer Motion', 'Canvas Math'],
      status: 'IN PROGRESS',
    },
    {
      stage: 'Future',
      title: 'Autonomous System Integration',
      description: 'Pioneering fully agentic developer instances that read codebases, self-correct errors, and build complete modules autonomously.',
      techs: ['Agentic IDEs', 'Recursive Coding Systems', 'AION Core'],
      status: 'ROADMAP',
    },
  ];

  // Monitor scroll progression to animate the line filling up
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Smooth out scroll progression using a spring
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" ref={containerRef} className="py-28 bg-background relative overflow-hidden">
      <Container>
        <SectionTitle
          title="AI Evolution Timeline"
          subtitle="Replacing chronological dates with execution stages. Watch the neural pathway animate as you scroll."
        />

        <div className="max-w-4xl mx-auto mt-20 relative">
          
          {/* Vertical Base Timeline Line (Track) */}
          <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-border-custom rounded-full" />
          
          {/* Glowing Animated Active Path Line */}
          <motion.div
            style={{
              scaleY,
              transformOrigin: 'top',
            }}
            className="absolute left-8 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-primary to-secondary rounded-full shadow-glow"
          />

          {/* Timeline Nodes */}
          <div className="flex flex-col gap-16 relative z-10">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left/Right content card block */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="p-6 rounded-custom-md bg-surface shadow-soft border border-border-custom glassmorphism hover:shadow-soft/80 transition-shadow duration-300 relative group"
                    >
                      {/* Floating status tag inside card */}
                      <span
                        className={`absolute top-4 right-4 text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full border ${
                          item.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : item.status === 'ACTIVE WORK'
                            ? 'bg-indigo-50 text-primary border-indigo-100'
                            : item.status === 'IN PROGRESS'
                            ? 'bg-amber-50 text-amber-600 border-amber-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                      >
                        {item.status}
                      </span>

                      {/* Header Stage Label */}
                      <span className="text-xs font-black uppercase tracking-widest text-primary/70 block mb-2">
                        Stage 0{idx + 1} // {item.stage}
                      </span>

                      {/* Title */}
                      <h4 className="font-heading text-lg md:text-xl font-bold text-text-main mb-3">
                        {item.title}
                      </h4>

                      {/* Description */}
                      <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Small Tech chips */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border-custom/50">
                        {item.techs.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[10px] font-medium bg-background border border-border-custom rounded-md text-text-muted hover:text-text-main transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Central Node Dot Anchor */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      whileInView={{
                        scale: [1, 1.15, 1],
                        borderColor: ['#E2E8F0', '#4F46E5', '#4F46E5'],
                      }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="w-5 h-5 rounded-full bg-white border-2 border-border-custom z-20 flex items-center justify-center shadow-soft"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </motion.div>
                  </div>

                  {/* Empty block to align on desktop grid layout */}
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

export default Experience;
