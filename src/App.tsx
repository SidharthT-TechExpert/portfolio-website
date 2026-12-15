import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Integrations } from './components/Integrations';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Workflow } from './components/Workflow';

const ThreeBackground = lazy(() =>
  import('./components/ThreeBackground').then((mod) => ({ default: mod.ThreeBackground })),
);

export function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [loadBackdrop, setLoadBackdrop] = useState(false);
  const topSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = topSentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (prefersReducedMotion || !isDesktop) return;

    const timer = setTimeout(() => setLoadBackdrop(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div
        ref={topSentinelRef}
        className="absolute top-0 left-0 h-[400px] w-px pointer-events-none"
        aria-hidden="true"
      />
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-[120] px-4 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold shadow-lg -translate-y-24 opacity-0 pointer-events-none focus:translate-y-0 focus:opacity-100 focus:pointer-events-auto transition-transform duration-150"
      >
        Skip to main content
      </a>

      <CustomCursor />
      <Navbar />
      {loadBackdrop && (
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      )}
      <div className="ambient-mesh" aria-hidden="true" />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Integrations />
        <Workflow />
        <Contact />
      </main>

      <Footer />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 group ${
          showBackToTop
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none translate-y-4'
        }`}
        style={{
          background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
          boxShadow: '0 0 20px rgba(99,102,241,0.4)',
        }}
      >
        <svg
          className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}

export default App;
