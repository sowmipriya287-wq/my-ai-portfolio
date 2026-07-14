import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export const NodeNetwork: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  // Spring physics variables for mouse parallax
  const parallaxRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 65;
    const connectionDist = 130;
    const mouseConnectionDist = 190;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 2 + 1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Interpolate parallax springs
      const p = parallaxRef.current;
      p.currentX += (p.targetX - p.currentX) * 0.06;
      p.currentY += (p.targetY - p.currentY) * 0.06;

      // 2. Draw Floating Ambient Lights (Gradients)
      // Large static Indigo background glow
      const bgGlow1 = ctx.createRadialGradient(
        canvas.width * 0.35 + p.currentX * 1.5,
        canvas.height * 0.45 + p.currentY * 1.5,
        0,
        canvas.width * 0.35 + p.currentX * 1.5,
        canvas.height * 0.45 + p.currentY * 1.5,
        400
      );
      bgGlow1.addColorStop(0, 'rgba(79, 70, 229, 0.06)');
      bgGlow1.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bgGlow1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Large static Cyan background glow
      const bgGlow2 = ctx.createRadialGradient(
        canvas.width * 0.7 - p.currentX * 1.2,
        canvas.height * 0.3 - p.currentY * 1.2,
        0,
        canvas.width * 0.7 - p.currentX * 1.2,
        canvas.height * 0.3 - p.currentY * 1.2,
        350
      );
      bgGlow2.addColorStop(0, 'rgba(6, 182, 212, 0.04)');
      bgGlow2.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bgGlow2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Interactive mouse follow glow
      if (mouseRef.current.active) {
        const mouseGlow = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          200
        );
        mouseGlow.addColorStop(0, 'rgba(6, 182, 212, 0.05)');
        mouseGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = mouseGlow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // 3. Update and Draw Particles (Offset by parallax offset)
      particles.forEach((pData) => {
        pData.x += pData.vx;
        pData.y += pData.vy;

        // Bounce boundaries
        if (pData.x < 0 || pData.x > canvas.width) pData.vx *= -1;
        if (pData.y < 0 || pData.y > canvas.height) pData.vy *= -1;

        // Drawing with parallax shift
        const drawX = pData.x + p.currentX;
        const drawY = pData.y + p.currentY;

        ctx.beginPath();
        ctx.arc(drawX, drawY, pData.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(79, 70, 229, 0.12)';
        ctx.fill();
      });

      // 4. Draw Connections Between Nodes (Offset by parallax offset)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(particles[i].x + p.currentX, particles[i].y + p.currentY);
            ctx.lineTo(particles[j].x + p.currentX, particles[j].y + p.currentY);
            ctx.strokeStyle = `rgba(79, 70, 229, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // 5. Draw connections to mouse
      if (mouseRef.current.active) {
        particles.forEach((pData) => {
          const drawX = pData.x + p.currentX;
          const drawY = pData.y + p.currentY;

          const dx = drawX - mouseRef.current.x;
          const dy = drawY - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDist) {
            const alpha = (1 - dist / mouseConnectionDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        });
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      mouseRef.current.x = mouseX;
      mouseRef.current.y = mouseY;
      mouseRef.current.active = true;

      // Update target parallax (max 25px drift)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      parallaxRef.current.targetX = ((mouseX - centerX) / centerX) * 20;
      parallaxRef.current.targetY = ((mouseY - centerY) / centerY) * 20;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      parallaxRef.current.targetX = 0;
      parallaxRef.current.targetY = 0;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.parentElement?.addEventListener('mousemove', handleMouseMove);
    canvas.parentElement?.addEventListener('mouseleave', handleMouseLeave);

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      canvas.parentElement?.removeEventListener('mousemove', handleMouseMove);
      canvas.parentElement?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};
