import { useEffect } from 'react';

/* Everything marked data-reveal="up" fades in and rises into place as it scrolls into view (bottom to top),
   staggered by --i. Also covers content added later (switching tabs, Search). Phones and
   "reduce motion" show everything at once, like the rest of the site (phones: true animates phones too). */
export function useRiseUp(rootRef, { phones = false } = {}) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const still = window.matchMedia?.(`(prefers-reduced-motion: reduce)${phones ? '' : ', (max-width: 767px)'}`).matches || !('IntersectionObserver' in window);
    const show = (el) => el.classList.add('is-in');
    if (still) {
      root.querySelectorAll('[data-reveal]').forEach(show);
      const mo = new MutationObserver(() => root.querySelectorAll('[data-reveal]:not(.is-in)').forEach(show));
      mo.observe(root, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    root.classList.add('fx-ready');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      show(el);
      io.unobserve(el);
      // once it has risen into place, drop the animation marker so the element's own hover effects work normally
      setTimeout(() => { el.removeAttribute('data-reveal'); el.style.removeProperty('--i'); }, 1700);
    }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    const seen = new WeakSet(); // elements this observer already watches
    const watch = () => root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(root, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); root.classList.remove('fx-ready'); };
  }, [rootRef, phones]);
}

export const rise = (i = 0) => ({ 'data-reveal': 'up', style: { '--i': i % 6 } });
