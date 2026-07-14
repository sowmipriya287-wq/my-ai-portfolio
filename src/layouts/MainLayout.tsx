import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from '../components/navbar/Navbar';
import { Footer } from '../components/footer/Footer';
import { Loading } from '../components/common/Loading';
import { Cursor } from '../components/common/Cursor';
import { AIAssistantOrb } from '../components/common/AIAssistantOrb';
import { LivingCanvas } from '../components/ui/LivingCanvas';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => { 
  useEffect(() => {
    // Force scroll position to top on page refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    window.scrollTo(0, 0);

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    let animationFrameId: number;

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-transparent relative selection:bg-indigo-100">
      {/* Living slow gradient canvas */}
      <LivingCanvas />

      {/* Cinematic loader */}
      <Loading />

      {/* Custom spring mouse cursor */}
      <Cursor />

      {/* Floating AI Assistant Orb */}
      <AIAssistantOrb />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};