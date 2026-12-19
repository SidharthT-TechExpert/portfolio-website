export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}
