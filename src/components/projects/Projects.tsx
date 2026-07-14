import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { ProjectCard } from './ProjectCard';
import { projects } from '../../data/projects';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Background Neon Glow Dots for Space Elimination */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-cyan-300/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-pink-300/5 blur-3xl pointer-events-none" />

      {/* Grid Mesh lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.015)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.015)_1.5px,transparent_1.5px)] [background-size:32px_32px] pointer-events-none" />

      <Container>
        
        {/* Editorial Styled Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
          <span className="font-heading text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-4 block">
            Module 03 // Mission Archive
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-slate-800 tracking-tight leading-none mb-6">
            System <span className="font-serif italic font-medium text-indigo-600/90">Deployments</span>
          </h2>
          <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold">
            Explore active laboratory modules spanning neural real-time voice synthesis, chip simulation visualizers, and Pinecone database nodes.
          </p>
        </div>

        {/* Asymmetric / Magazine-style offset grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 items-stretch relative z-10">
          {projects.map((project, idx) => {
            const getParallaxOffset = (index: number) => {
              if (index === 0) return -25;
              if (index === 1) return 35;
              return -10;
            };

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 + getParallaxOffset(idx) }}
                whileInView={{ opacity: 1, y: getParallaxOffset(idx) }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.95, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-full relative"
              >
                {/* Micro tech code floating in background of each project wrapper slot */}
                <div className="absolute -top-4 left-4 font-mono text-[7px] text-slate-300 select-none hidden md:block">
                  SLOT_0{idx + 1} // SECURE_HASH: 0x9D2{idx}
                </div>

                <ProjectCard project={project} />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
