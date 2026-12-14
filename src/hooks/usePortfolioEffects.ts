import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { animate } from 'animejs';

export function useScrollAnimate<T extends HTMLElement>(delay = 0, distance = 32) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.style.opacity = '0';
    element.style.transform = `translateY(${distance}px)`;

    let anim: ReturnType<typeof animate> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anim = animate(element, {
              opacity: [0, 1],
              translateY: [distance, 0],
              scale: [0.98, 1],
              delay,
              duration: 850,
              ease: 'outCubic',
            });
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (anim && typeof anim.pause === 'function') {
        anim.pause();
      }
    };
  }, [delay, distance]);

  return ref;
}

export function useSpotlight() {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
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

export function useMagnetic<T extends HTMLElement>(strength = 14) {
  const ref = useRef<T | null>(null);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    return () => {
      if (animRef.current && typeof animRef.current.pause === 'function') {
        animRef.current.pause();
      }
    };
  }, []);

  const onMouseMove = (e: MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);

    if (animRef.current && typeof animRef.current.pause === 'function') {
      animRef.current.pause();
    }

    animRef.current = animate(el, {
      translateX: deltaX * strength,
      translateY: deltaY * strength,
      duration: 300,
      ease: 'outQuad',
    });
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (animRef.current && typeof animRef.current.pause === 'function') {
      animRef.current.pause();
    }
    animRef.current = animate(el, {
      translateX: 0,
      translateY: 0,
      duration: 650,
      ease: 'outElastic(1, .6)',
    });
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
    const top = el.getBoundingClientRect().top + window.scrollY - 75;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export const HERO_GLOW_STYLES: CSSProperties[] = [
  { background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)' },
  { background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)' },
  { background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)' },
];
