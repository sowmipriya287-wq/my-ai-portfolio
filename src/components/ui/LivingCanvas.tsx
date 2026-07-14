import React, { useEffect, useRef, useState } from 'react';
import { useThemeConfig } from '../../context/ThemeConfigContext';
import type { ThemePreset } from '../../context/ThemeConfigContext';

interface Blob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
}

export const LivingCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { config } = useThemeConfig();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll progress to shift sections glow color
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = window.scrollY / totalHeight;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Soft spotlights overrides
  const getDynamicColors = (scrollVal: number, activePreset: ThemePreset): string[] => {
    if (!config.isAutoTime) {
      switch (activePreset) {
        case 'morning':
          return ['rgba(254, 215, 170, 0.45)', 'rgba(253, 244, 201, 0.45)', 'rgba(255, 228, 230, 0.45)'];
        case 'afternoon':
          return ['rgba(186, 230, 253, 0.45)', 'rgba(207, 250, 254, 0.45)', 'rgba(209, 250, 229, 0.45)'];
        case 'night':
          return ['rgba(224, 231, 255, 0.45)', 'rgba(233, 213, 255, 0.45)', 'rgba(254, 205, 211, 0.45)'];
        default:
          return ['rgba(255, 228, 230, 0.45)', 'rgba(253, 244, 201, 0.45)', 'rgba(254, 215, 170, 0.45)'];
      }
    }

    if (scrollVal < 0.18) {
      // 1. AI Core (Hero): Aurora (Cyan, Violet, Light Blue)
      return ['rgba(207, 250, 254, 0.5)', 'rgba(224, 231, 255, 0.45)', 'rgba(186, 230, 253, 0.5)'];
    } else if (scrollVal < 0.42) {
      // 2. Memory Bank (About): Pink Glow
      return ['rgba(252, 231, 243, 0.55)', 'rgba(254, 226, 226, 0.45)', 'rgba(224, 231, 255, 0.45)'];
    } else if (scrollVal < 0.68) {
      // 3. Neural Skills (Skills): Purple Energy
      return ['rgba(243, 232, 255, 0.6)', 'rgba(224, 231, 255, 0.5)', 'rgba(252, 231, 243, 0.45)'];
    } else if (scrollVal < 0.88) {
      // 4. Mission Archive (Projects): Cyan Glass
      return ['rgba(207, 250, 254, 0.6)', 'rgba(186, 230, 253, 0.5)', 'rgba(207, 250, 254, 0.4)'];
    } else {
      // 5. Communication Hub (Contact): Mint Glow
      return ['rgba(209, 250, 229, 0.6)', 'rgba(254, 244, 199, 0.45)', 'rgba(255, 237, 213, 0.5)'];
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let blobs: Blob[] = [];
    let particles: Particle[] = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initBlobs();
      initParticles();
    };

    const colors = getDynamicColors(scrollProgress, config.preset);

    const initBlobs = () => {
      blobs = [
        {
          x: canvas.width * 0.2,
          y: canvas.height * 0.35,
          vx: 0.08,
          vy: 0.06,
          radius: Math.min(canvas.width, canvas.height) * 0.45,
          color: colors[0]
        },
        {
          x: canvas.width * 0.8,
          y: canvas.height * 0.45,
          vx: -0.06,
          vy: 0.08,
          radius: Math.min(canvas.width, canvas.height) * 0.4,
          color: colors[1]
        },
        {
          x: canvas.width * 0.5,
          y: canvas.height * 0.75,
          vx: 0.05,
          vy: -0.07,
          radius: Math.min(canvas.width, canvas.height) * 0.48,
          color: colors[2]
        }
      ];
    };

    const initParticles = () => {
      particles = [];
      const particleCount = config.weather === 'rain' ? 80 : 35;
      for (let i = 0; i < particleCount; i++) {
        const speedMultiplier = config.particleSpeed === 'slow' ? 0.3 : config.particleSpeed === 'fast' ? 1.8 : 1.0;
        
        let p: Particle = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: 0,
          vy: 0,
          radius: 1,
          opacity: Math.random() * 0.5 + 0.1,
          color: '#818CF8'
        };

        if (config.weather === 'rain') {
          p.vy = (Math.random() * 4 + 4) * speedMultiplier;
          p.vx = -0.5 * speedMultiplier;
          p.radius = Math.random() * 1 + 0.5;
        } else if (config.weather === 'wind') {
          p.vx = (Math.random() * 3 + 2) * speedMultiplier;
          p.vy = (Math.random() * 0.4 - 0.2) * speedMultiplier;
          p.radius = Math.random() * 1.5 + 0.5;
        } else {
          p.vx = (Math.random() - 0.5) * 0.2 * speedMultiplier;
          p.vy = (Math.random() - 0.5) * 0.2 * speedMultiplier;
          p.radius = Math.random() * 2 + 0.5;
        }
        
        particles.push(p);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const speedFactor = config.particleSpeed === 'slow' ? 0.45 : config.particleSpeed === 'fast' ? 2.5 : 1.0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.002; // slow liquid motion factor

      // 1. Draw Living Liquid Pastel Background Gradient instead of plain white
      const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const h1 = (240 + Math.sin(time * 1.2) * 45) % 360; // Shifting Lavender
      const h2 = (335 + Math.cos(time * 0.8) * 35) % 360; // Shifting Blush Pink
      const h3 = (195 + Math.sin(time * 1.5) * 25) % 360; // Shifting Cyan/Aqua
      const h4 = (145 + Math.cos(time * 1.0) * 35) % 360; // Shifting Mint/Green

      bgGrad.addColorStop(0, `hsl(${h1}, 95%, 96%)`);
      bgGrad.addColorStop(0.35, `hsl(${h2}, 95%, 95%)`);
      bgGrad.addColorStop(0.7, `hsl(${h3}, 95%, 96%)`);
      bgGrad.addColorStop(1, `hsl(${h4}, 95%, 95%)`);

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Draw drifting accent glows
      blobs.forEach((blob) => {
        blob.x += blob.vx * speedFactor;
        blob.y += blob.vy * speedFactor;

        if (blob.x - blob.radius < 0 || blob.x + blob.radius > canvas.width) {
          blob.vx *= -1;
        }
        if (blob.y - blob.radius < 0 || blob.y + blob.radius > canvas.height) {
          blob.vy *= -1;
        }

        const dx = mousePos.x - blob.x;
        const dy = mousePos.y - blob.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 600) {
          blob.x += dx * 0.0003;
          blob.y += dy * 0.0003;
        }

        const gradient = ctx.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );
        
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(0.5, blob.color.replace('0.6', '0.28').replace('0.5', '0.22'));
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (config.weather === 'rain') {
          if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.5, p.y + p.vy * 1.5);
          ctx.strokeStyle = `rgba(147, 51, 234, ${p.opacity * 0.4})`; // soft purple rain lines
          ctx.lineWidth = p.radius;
          ctx.stroke();
        } else if (config.weather === 'wind') {
          if (p.x > canvas.width) {
            p.x = -10;
            p.y = Math.random() * canvas.height;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(236, 72, 153, ${p.opacity * 0.3})`;
          ctx.fill();
        } else {
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          p.opacity += (Math.random() - 0.5) * 0.05;
          p.opacity = Math.max(0.1, Math.min(0.6, p.opacity));

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity * 0.4})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [config.preset, config.weather, config.particleSpeed, scrollProgress, mousePos]);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none select-none">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 noise-grain opacity-[0.02] pointer-events-none" />
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          boxShadow: 'inset 0 0 160px rgba(99, 102, 241, 0.04)',
        }}
      />
    </div>
  );
};

export default LivingCanvas;
