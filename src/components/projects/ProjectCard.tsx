import React, { useRef, useState, useEffect } from 'react';
import type { Project } from '../../types/project';
import { Badge } from '../ui/Badge';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0, hoverX: 0, hoverY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Core background color mappings for projects to keep them uniquely themed
  const getThemePalette = (id: string) => {
    switch (id) {
      case 'aion-assistant':
        return {
          primary: '#6366F1', // Indigo
          glow: 'rgba(238, 242, 255, 0.95)',
          dots: ['#FFC0CB', '#E0F2FE', '#E9D5FF'] // Pastel Pink, Blue, Violet
        };
      case 'neural-chip':
        return {
          primary: '#06B6D4', // Cyan
          glow: 'rgba(236, 254, 255, 0.95)',
          dots: ['#ECFDF5', '#E0F2FE', '#FEF9C3'] // Mint, Blue, Yellow
        };
      default: // semantic-synapse
        return {
          primary: '#EC4899', // Pink
          glow: 'rgba(255, 241, 242, 0.95)',
          dots: ['#FFEDD5', '#FEE2E2', '#EEF2FF'] // Peach, Coral, Lavender
        };
    }
  };

  const palette = getThemePalette(project.id);

  // Renders a high-end vector connection graph on the card's canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;
    
    // Core points configuration
    let points: { x: number; y: number; ox: number; oy: number; speed: number; phase: number; size: number; color: string }[] = [];
    const numPoints = 6;
    
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      points.push({
        x: 170 + Math.cos(angle) * 70,
        y: 80 + Math.sin(angle) * 35,
        ox: 170 + Math.cos(angle) * 70,
        oy: 80 + Math.sin(angle) * 35,
        speed: 0.015 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        size: Math.random() * 3 + 2,
        color: palette.dots[i % palette.dots.length]
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // 1. Draw solid background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Dynamic spotlight radial glow on hover
      const radGlow = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, 130
      );
      radGlow.addColorStop(0, isHovered ? palette.glow : 'rgba(255,255,255,0.7)');
      radGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = radGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 3. Grid line overlays
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.06)';
      ctx.lineWidth = 0.8;
      const gridSize = 20;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // 4. Scanner Laser Sweep Bar
      const sweepX = (time * 120) % canvas.width;
      ctx.strokeStyle = `rgba(99, 102, 241, ${isHovered ? 0.35 : 0.1})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sweepX, 0);
      ctx.lineTo(sweepX, canvas.height);
      ctx.stroke();

      // 5. Connect and Drift Node Points
      const currentSpeed = isHovered ? 2.2 : 0.7;
      points.forEach((pt, idx) => {
        pt.phase += pt.speed * currentSpeed;
        pt.x = pt.ox + Math.cos(pt.phase + idx) * 14;
        pt.y = pt.oy + Math.sin(pt.phase) * 10;
      });

      ctx.lineWidth = 0.8;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = (1 - dist / 110) * (isHovered ? 0.45 : 0.18);
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // 6. Draw Nodes Spheres
      points.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
      });

      // 7. Interactive Alphanumeric Diagnostic Logs Overlay on Canvas
      ctx.fillStyle = 'rgba(71, 85, 105, 0.75)';
      ctx.font = 'bold 8px "Courier New", monospace';
      
      const line1 = `SYS_STATUS: ACTIVE // DEV_${project.id.toUpperCase()}`;
      const line2 = `COMPILER: STABLE // THREAD_0x8F${Math.floor(time * 10) % 10}`;
      const line3 = `LATENCY: ${12 + (Math.floor(time * 50) % 4)}ms // MEM_MAP: 100%`;
      
      ctx.fillText(line1, 16, 24);
      ctx.fillText(line2, 16, 36);
      if (isHovered) {
        ctx.fillStyle = '#6366F1';
        ctx.fillText(line3, 16, 48);
        ctx.fillText('STATUS: EXEC_LOGS_PLAYBACKING...', 16, 140);
      } else {
        ctx.fillText('STATUS: IDLE // AWAITING_TRANS', 16, 48);
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isHovered, palette, project.id, project.title]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card center
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;

    // Calculate rotation limits (up to 8 degrees)
    const rotateY = (x / (width / 2)) * 8;
    const rotateX = -(y / (height / 2)) * 8;

    const hoverX = e.clientX - rect.left;
    const hoverY = e.clientY - rect.top;

    setCoords({ rotateX, rotateY, hoverX, hoverY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ rotateX: 0, rotateY: 0, hoverX: 0, hoverY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
      className="h-full group"
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale3d(1.03, 1.03, 1.03)`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        className="glassmorphism rounded-custom-md border border-white/60 hover:shadow-soft duration-500 relative"
      >
        {/* Luxury Glass Shine line sweeping across card face on hover */}
        <div className="animate-glass-sweep" />

        {/* Dynamic Vector Core Canvas preview */}
        <div className="relative w-full h-[160px] overflow-hidden border-b border-white/45 bg-white/40">
          <canvas
            ref={canvasRef}
            width={340}
            height={160}
            className="w-full h-full object-cover block"
          />
          {/* Decorative glass frame corner marks */}
          <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-slate-300/40" />
          <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-slate-300/40" />
          <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-slate-300/40" />
          <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-slate-300/40" />
        </div>

        {/* Card Body */}
        <div className="p-7 flex flex-col flex-grow relative bg-white/10">
          
          {/* Radial Pointer Flashlight reflection shadow overlay */}
          {isHovered && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `radial-gradient(circle 220px at ${coords.hoverX}px ${coords.hoverY}px, rgba(255, 255, 255, 0.35) 0%, transparent 80%)`,
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}

          <div className="relative z-10 flex-grow">
            {/* Header Title & Actions */}
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-heading text-xl font-black text-slate-800 leading-tight">
                {project.title}
              </h3>
              
              {/* Action Links with Hover Color Shifting */}
              <div className="flex gap-3 text-text-muted">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-500 transition-colors p-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiGithub size={16} />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-500 transition-colors p-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed mb-6 font-bold">
              {project.description}
            </p>
          </div>

          {/* Tech badges section */}
          <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-white/40 mt-auto">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="primary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;
