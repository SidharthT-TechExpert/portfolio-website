import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Engineering } from './components/Engineering';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { FEATURED_PROJECTS } from './data/portfolio';
import { useScrollReveals, useSmoothWheelScroll } from './hooks/usePortfolioEffects';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string>('quickbite');
  const [activeSection, setActiveSection] = useState<string>('top');

  useSmoothWheelScroll();
  useScrollReveals();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of ['top', 'engineering', 'journey', 'about', 'contact']) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    return () => sectionObserver.disconnect();
  }, []);

  const openProjectById = (id: string) => {
    const match = FEATURED_PROJECTS.find((item) => item.id === id);
    if (match) {
      setActiveProjectId(match.id);
      setSelectedProject(match);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[120] px-4 py-2.5 bg-on-surface text-surface font-label text-label-sm uppercase tracking-wider -translate-y-24 opacity-0 pointer-events-none focus:translate-y-0 focus:opacity-100 focus:pointer-events-auto transition-transform duration-150"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero
          activeProjectId={activeProjectId}
          onSelectProjectId={setActiveProjectId}
          onInspectProject={openProjectById}
        />
        <Engineering
          activeProjectId={activeProjectId}
          onSelectProjectId={setActiveProjectId}
          onInspectProject={openProjectById}
        />
        <Projects
          activeProjectId={activeProjectId}
          onSelectProjectId={setActiveProjectId}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
