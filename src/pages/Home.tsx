import React from 'react';
import { useViewConfig } from '../context/ViewConfigContext';
import { Hero } from '../components/hero/Hero';
import { TrustedCompanies } from '../components/hero/TrustedCompanies';
import { About } from '../components/about/About';
import { Skills } from '../components/skills/Skills';
import { Projects } from '../components/projects/Projects';
import { UniverseTimeline } from '../components/timeline/UniverseTimeline';
import { Contact } from '../components/contact/Contact';
import { MarqueeDivider } from '../components/ui/MarqueeDivider';
import { Stats } from '../components/ui/Stats';
import { AIConsole } from '../components/ui/AIConsole';

// Direct module workspaces with brand new statements & telemetry details
import { AboutWorkspace } from '../components/about/AboutWorkspace';
import { SkillsWorkspace } from '../components/skills/SkillsWorkspace';
import { ProjectsWorkspace } from '../components/projects/ProjectsWorkspace';
import { TimelineWorkspace } from '../components/timeline/TimelineWorkspace';
import { ContactWorkspace } from '../components/contact/ContactWorkspace';

export const Home: React.FC = () => {
  const { activeView } = useViewConfig();

  // Render workspace components depending on active view selection
  if (activeView === 'about') return <AboutWorkspace />;
  if (activeView === 'skills') return <SkillsWorkspace />;
  if (activeView === 'projects') return <ProjectsWorkspace />;
  if (activeView === 'timeline') return <TimelineWorkspace />;
  if (activeView === 'contact') return <ContactWorkspace />;

  // Default 'home' scroll canvas view
  return (
    <div className="flex flex-col bg-transparent pb-20">
      
      {/* 1. Hero Section */}
      <Hero />
      <TrustedCompanies />
      
      {/* 2. Divider & About Glass World layout */}
      <MarqueeDivider text="AI EXPERIENCE PLATFORM • NEURAL INTERFACE" />
      <About />
      <Stats />
      
      {/* 3. Divider & Draggable Floating Islands Skills Section */}
      <MarqueeDivider text="MICROPROCESSOR STACK • ARCHITECTURE" reverse />
      <Skills />
      
      {/* 4. Divider & 3D Tilt Projects Gallery */}
      <MarqueeDivider text="NEURAL ARCHITECTURE SHOWCASE • FEATURED WORK" />
      <Projects />
      
      {/* 5. Glowing Wavy Line Timeline Pathway */}
      <UniverseTimeline />
      
      {/* 6. AI Console Interactive Portal */}
      <MarqueeDivider text="AI CONTROL INTERFACE • PORTAL" reverse />
      <AIConsole />
      
      {/* 7. Divider & Connect/Contact chat panel */}
      <MarqueeDivider text="INTELLIGENCE ASSISTANT • GET IN TOUCH" />
      <Contact />
    </div>
  );
};

export default Home;
