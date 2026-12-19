import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Engineering } from './components/Engineering';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { PRIMARY_PROJECTS, SHOWCASE_PROJECTS } from './data/portfolio';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const openProjectById = (id: string) => {
    const match = [...PRIMARY_PROJECTS, ...SHOWCASE_PROJECTS].find((item) => item.id === id);
    if (match) setSelectedProject(match);
  };

  return (
    <>
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[120] px-4 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold shadow-md -translate-y-24 opacity-0 pointer-events-none focus:translate-y-0 focus:opacity-100 focus:pointer-events-auto transition-transform duration-150"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="min-h-screen">
        <Hero onInspectProject={openProjectById} />
        <Projects selectedProject={selectedProject} onSelectProject={setSelectedProject} />
        <Engineering onInspectProject={openProjectById} />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
