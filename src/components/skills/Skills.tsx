import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionTitle } from '../ui/SectionTitle';

interface SkillNode {
  name: string;
  category: string;
  description: string;
  details: string[];
  color: string;
  accentBg: string;
  x3d: number;
  y3d: number;
  z3d: number;
}

export const Skills: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const skillsList: SkillNode[] = [
    {
      name: 'React 19 & Next.js',
      category: 'Interface Core Engine',
      description: 'Orchestrating client-side reactive DOM states, Server Components pre-renders, Concurrent loops, and layout transitions.',
      details: ['Concurrent Render Layers', 'Next.js 15 App Routers', 'Framer Layout Syncs', 'Virtual DOM Optimizations'],
      color: '#06B6D4',
      accentBg: 'rgba(6, 182, 212, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'TypeScript',
      category: 'Type Compilation Node',
      description: 'Designing strictly typed architectures, generics wrappers, mapped schemas, and asynchronous type safety structures.',
      details: ['Type-safe API Clients', 'Utility Type Matrices', 'Asynchronous Type Mappings', 'Strict Compiler Protocols'],
      color: '#6366F1',
      accentBg: 'rgba(99, 102, 241, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Amazon Web Services',
      category: 'Distributed Edge Gateway',
      description: 'Deploying low-latency serverless Lambda functions, CloudFront CDNs, S3 cache configurations, and secure VPC gateways.',
      details: ['AWS Serverless Lambda', 'CloudFront CDN Caches', 'EC2 Virtualization Nodes', 'IAM Security Protocols'],
      color: '#F97316',
      accentBg: 'rgba(249, 115, 22, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Git & DevOps CI/CD',
      category: 'Pipeline Automation Engine',
      description: 'Streamlining CI/CD release loops, automated integration tasks, container deployments, and rebase structures.',
      details: ['GitHub Actions Automations', 'Semantic Releases', 'Docker Containers', 'Version Control Workflows'],
      color: '#EC4899',
      accentBg: 'rgba(236, 72, 153, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Oracle PL/SQL',
      category: 'Database Architecture',
      description: 'Structuring Pl/SQL logic scripts, composite indexing caches, query optimizations, and secure transactions.',
      details: ['Database Triggers & Procs', 'Index Overhauls & Partitions', 'Relational Normalizations', 'High-throughput Caching'],
      color: '#EF4444',
      accentBg: 'rgba(239, 68, 68, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Vector DBs & APIs',
      category: 'Semantic Retrieval Index',
      description: 'Compiling Pinecone high-dimensional indices, LangChain retrieval vectors, REST, and GraphQL microservices.',
      details: ['Pinecone Vector Indices', 'REST / GraphQL Gateways', 'LangChain Agent Graphs', 'Edge Routing Networks'],
      color: '#10B981',
      accentBg: 'rgba(16, 185, 129, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Tailwind CSS v4',
      category: 'Refractive Stylesheet Core',
      description: 'Designing luxury layout systems, custom themes overrides, glassmorphism templates, and fluid media layouts.',
      details: ['Tailwind v4 theme blocks', 'Custom Class Utilities', 'Fluid Responsiveness layouts', 'Design Tokens Mapping'],
      color: '#A855F7',
      accentBg: 'rgba(168, 85, 247, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    },
    {
      name: 'Web Audio API',
      category: 'Synthesizer Audio Signal',
      description: 'Interfacing browser audio channels, frequency node configurations, sound waveforms, and live voice playback loops.',
      details: ['AudioContext Oscillators', 'Gain Node Configurations', 'Real-time Waveform Graphs', 'Low-latency Synthesis'],
      color: '#14B8A6',
      accentBg: 'rgba(20, 184, 166, 0.1)',
      x3d: 0, y3d: 0, z3d: 0
    }
  ];

  const [activeSkill, setActiveSkill] = useState<SkillNode>(skillsList[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    
    // Distribute nodes evenly on a 3D Unit Sphere (radius = 1) using Golden Spiral method
    const nodes: SkillNode[] = skillsList.map((skill, idx) => {
      const phi = Math.acos(-1 + (2 * idx) / skillsList.length);
      const theta = Math.sqrt(skillsList.length * Math.PI) * phi;
      return {
        ...skill,
        x3d: Math.sin(phi) * Math.cos(theta),
        y3d: Math.sin(phi) * Math.sin(theta),
        z3d: Math.cos(phi)
      };
    });

    // Handle mouse rotation momentum velocities
    let speedX = 0.003;
    let speedY = 0.003;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Map offset from center to velocity speed target
      speedY = (mouseX - centerX) * 0.00004;
      speedX = (mouseY - centerY) * 0.00004;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    const focalLength = 300;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Compute responsive radius dynamically
      const currentRadius = Math.min(canvas.width, canvas.height) * 0.35;

      // Draw background grid circles
      ctx.strokeStyle = 'rgba(99,102,241,0.03)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(centerX, centerY, currentRadius * 0.6, 0, Math.PI * 2);
      ctx.stroke();

      // Rotate sphere coords around Y and X axis
      const cosY = Math.cos(speedY);
      const sinY = Math.sin(speedY);
      const cosX = Math.cos(speedX);
      const sinX = Math.sin(speedX);

      nodes.forEach((node) => {
        // Y-axis rotation
        let x1 = node.x3d * cosY - node.z3d * sinY;
        let z1 = node.z3d * cosY + node.x3d * sinY;

        // X-axis rotation
        let y2 = node.y3d * cosX - z1 * sinX;
        let z2 = z1 * cosX + node.y3d * sinX;

        node.x3d = x1;
        node.y3d = y2;
        node.z3d = z2;

        // 3D Perspective Scaling
        const scale = focalLength / (focalLength + node.z3d * currentRadius);
        const x2d = centerX + node.x3d * currentRadius * scale;
        const y2d = centerY + node.y3d * currentRadius * scale;
        const opacity = Math.max(0.15, Math.min(1.0, (focalLength - node.z3d * currentRadius) / (focalLength * 1.5)));

        // Connect near nodes in 3D (unit distance check)
        nodes.forEach((other) => {
          const dx = node.x3d - other.x3d;
          const dy = node.y3d - other.y3d;
          const dz = node.z3d - other.z3d;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          
          if (dist > 0 && dist < 0.95) {
            const scaleOther = focalLength / (focalLength + other.z3d * currentRadius);
            const x2dOther = centerX + other.x3d * currentRadius * scaleOther;
            const y2dOther = centerY + other.y3d * currentRadius * scaleOther;
            
            ctx.beginPath();
            ctx.moveTo(x2d, y2d);
            ctx.lineTo(x2dOther, y2dOther);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        // Draw node tag
        ctx.fillStyle = node.color;
        ctx.globalAlpha = opacity;
        ctx.font = `bold ${Math.max(10, Math.floor(13 * scale))}px "Outfit", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Draw glowing point
        ctx.beginPath();
        ctx.arc(x2d, y2d - 12, 3.5 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Draw Text tag
        ctx.fillStyle = '#1E293B'; // dark text
        ctx.fillText(node.name, x2d, y2d + 4);
        ctx.globalAlpha = 1.0;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const handleCanvasClick = () => {
    const idx = (skillsList.findIndex(s => s.name === activeSkill.name) + 1) % skillsList.length;
    setActiveSkill(skillsList[idx]);
  };

  return (
    <section id="skills" className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Background Tech Meshing */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.012)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(99,102,241,0.012)_1.5px,transparent_1.5px)] [background-size:48px_48px] pointer-events-none" />

      <Container>
        <SectionTitle
          title="Neural Skills Core"
          subtitle="3D Interactive Spherical Neural Network. Projecting coordinates in real-time. Hover to spin the mesh, click visualizer to cycle nodes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-16 items-stretch relative z-10">
          
          {/* 3D Sphere Projection Canvas Field (Columns: 7 of 12) */}
          <div 
            ref={containerRef}
            className="lg:col-span-7 h-[420px] bg-white/20 border border-white/60 rounded-[32px] relative overflow-hidden shadow-glass backdrop-blur-sm cursor-pointer"
          >
            {/* Degree status logs */}
            <div className="absolute top-4 left-6 font-mono text-[8px] text-slate-400 font-bold">
              SYSTEM: 3D_SPHERE_RENDERER // MOMENTUM: ACTIVE
            </div>
            
            <div className="absolute bottom-4 right-6 font-mono text-[8px] text-slate-400 font-bold">
              RAD: 160PX // FOCUS: 300
            </div>

            <canvas
              ref={canvasRef}
              width={540}
              height={420}
              onClick={handleCanvasClick}
              className="w-full h-full block"
            />
          </div>

          {/* Module Detail Inspector Card (Columns: 5 of 12) */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glassmorphism p-8 rounded-[32px] border border-white/70 shadow-glass relative overflow-hidden group flex flex-col justify-between w-full"
              >
                <div className="animate-glass-sweep" />

                <div>
                  {/* Decorative Subsystem Line */}
                  <div 
                    className="w-16 h-1 rounded-full mb-6"
                    style={{ backgroundColor: activeSkill.color }}
                  />

                  <span 
                    className="text-[10px] font-black uppercase tracking-widest mb-2 block"
                    style={{ color: activeSkill.color }}
                  >
                    {activeSkill.category}
                  </span>

                  <h3 className="font-heading text-2xl font-black text-slate-800 mb-4">
                    {activeSkill.name}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed font-bold mb-8">
                    {activeSkill.description}
                  </p>
                </div>

                {/* Core Specifications Grid */}
                <div className="flex flex-col gap-4">
                  <span className="font-heading text-[10px] font-black uppercase tracking-widest text-slate-700 block">
                    Execution Operations
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSkill.details.map((detail, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-2.5 bg-white/45 border border-white/60 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-700 shadow-sm"
                      >
                        <span 
                          className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                          style={{ backgroundColor: activeSkill.color }}
                        />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ambient Soft Glow Overlay */}
                <div 
                  className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${activeSkill.color} 0%, transparent 70%)`
                  }}
                />

                {/* Glowing Corner Accents */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-indigo-400/20 rounded-tr-[32px]" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-indigo-400/20 rounded-bl-[32px]" />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Skills;
