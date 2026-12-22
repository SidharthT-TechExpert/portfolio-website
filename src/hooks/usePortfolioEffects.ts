import { useEffect } from 'react';

let activeProgrammaticScrollId = 0;

function cancelProgrammaticScroll() {
  if (activeProgrammaticScrollId) {
    window.cancelAnimationFrame(activeProgrammaticScrollId);
    activeProgrammaticScrollId = 0;
  }
}

export function smoothScrollTo(targetTop: number, durationMs?: number): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clampedTarget = Math.min(Math.max(0, targetTop), maxScroll);

  cancelProgrammaticScroll();

  if (prefersReducedMotion) {
    window.scrollTo({ top: clampedTarget, behavior: 'instant' as ScrollBehavior });
    return;
  }

  const startY = window.scrollY;
  const delta = clampedTarget - startY;
  if (Math.abs(delta) < 1) return;

  const duration =
    durationMs ?? Math.min(920, Math.max(460, 420 + Math.abs(delta) * 0.16));
  const startTime = performance.now();

  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuart(progress);

    window.scrollTo({ top: startY + delta * eased, behavior: 'instant' as ScrollBehavior });

    if (progress < 1) {
      activeProgrammaticScrollId = window.requestAnimationFrame(step);
    } else {
      activeProgrammaticScrollId = 0;
    }
  };

  activeProgrammaticScrollId = window.requestAnimationFrame(step);
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
  smoothScrollTo(top);
}

function findScrollableAncestor(target: EventTarget | null, deltaY: number): HTMLElement | null {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) return node;
    }
    node = node.parentElement;
  }
  return null;
}

export function useSmoothWheelScroll(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = 0;
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let isAnimating = false;

    const stopWheelAnimation = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.min(Math.max(0, targetY), maxScroll);

      // Frame-rate independent exponential damping for silky mouse-wheel momentum
      const alpha = 1 - Math.exp(-12.5 * dt);
      currentY += (targetY - currentY) * alpha;

      if (Math.abs(targetY - currentY) < 0.45) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        rafId = 0;
        isAnimating = false;
        lastTime = 0;
        return;
      }

      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.body.style.overflow === 'hidden') return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (findScrollableAncestor(e.target, e.deltaY)) return;

      cancelProgrammaticScroll();

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.min(Math.max(0, targetY + delta), maxScroll);

      if (!isAnimating) {
        isAnimating = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPassiveScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onInterrupt = () => {
      cancelProgrammaticScroll();
      stopWheelAnimation();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        onInterrupt();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onPassiveScroll, { passive: true });
    window.addEventListener('touchstart', onInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });
    window.addEventListener('resize', onPassiveScroll, { passive: true });

    return () => {
      stopWheelAnimation();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onPassiveScroll);
      window.removeEventListener('touchstart', onInterrupt);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onPassiveScroll);
    };
  }, []);
}

export function useScrollReveals(): void {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!nodes.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const el of nodes) el.classList.add('is-revealed');
      return;
    }

    const revealVisibleOrPassed = () => {
      const triggerLine = window.innerHeight * 0.96;
      for (const el of nodes) {
        if (el.classList.contains('is-revealed')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          el.classList.add('is-revealed');
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.05 }
    );

    for (const el of nodes) observer.observe(el);

    // Reveal items already visible/passed on mount & during fast programmatic jumps
    const rafInit = window.requestAnimationFrame(revealVisibleOrPassed);
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    window.addEventListener('resize', revealVisibleOrPassed, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafInit);
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleOrPassed);
      window.removeEventListener('resize', revealVisibleOrPassed);
    };
  }, []);
}
