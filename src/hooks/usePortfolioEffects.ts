import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';

export function useScrollAnimate<T extends HTMLElement>(delay = 0, distance = 20, immediate = false) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const skipReveal =
      immediate ||
      window.innerWidth < 768 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
      typeof IntersectionObserver === 'undefined';
    if (skipReveal) {
      return;
    }

    element.style.opacity = '0';
    element.style.transform = `translate3d(0, ${distance}px, 0)`;
    element.style.transition = `opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.style.opacity = '1';
            element.style.transform = 'translate3d(0, 0, 0)';
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, distance, immediate]);

  return ref;
}

export function useSpotlight() {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  };

  return {
    className: 'spotlight-card',
    onMouseMove,
  };
}

export function useMagnetic<T extends HTMLElement>(strength = 12) {
  const ref = useRef<T | null>(null);

  const isDisabled = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  const onMouseMove = (e: MouseEvent<T>) => {
    const el = ref.current;
    if (!el || isDisabled()) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);

    el.style.transition = 'transform 0.18s ease-out';
    el.style.transform = `translate3d(${(deltaX * strength).toFixed(1)}px, ${(deltaY * strength).toFixed(1)}px, 0)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el || isDisabled()) return;

    el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return {
    ref,
    onMouseMove,
    onMouseLeave,
  };
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 82;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
}

export const HERO_GLOW_STYLES: CSSProperties[] = [
  { background: 'radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%)' },
  { background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)' },
];
