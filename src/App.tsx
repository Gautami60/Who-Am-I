import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { TechnologiesSection } from './components/TechnologiesSection';
import { ResearchSection } from './components/ResearchSection';
import { JourneySection } from './components/JourneySection';
import { ExploringSection } from './components/ExploringSection';
import { ContactSection } from './components/ContactSection';
import { ScrollProgressThread } from './components/ScrollProgressThread';
import { CustomCursor } from './components/CustomCursor';
import { ScrollKineticRibbon } from './components/MotionPrimitives';
import type { ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#541322] text-[#F4EBDD]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#F4EBDD] focus:px-4 focus:py-2 focus:font-mono-label focus:text-xs focus:text-[#541322]"
        >
          Skip to main content
        </a>

        <ScrollProgressThread />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <ScrollKineticRibbon
            variant="burgundy"
            items={[
              'Exploring Intelligence',
              'Engineering Possibilities',
              'Applied ML',
              'Agentic Systems',
              'Privacy Engineering',
            ]}
          />
          <AboutSection />
          <WorkSection onSelectProject={setSelectedProject} />
          <TechnologiesSection />
          <ResearchSection />
          <JourneySection />
          <ExploringSection />
        </main>

        <ContactSection />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
