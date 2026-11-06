import { useEffect } from 'react';

/**
 * Reveals every [data-reveal] element once, as it scrolls into view.
 * - Animates only when the user is scrolling DOWN.
 * - Anything entering while scrolling up, or already above the viewport
 *   (page reload mid-page, anchor jumps), is shown instantly with no animation.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-in', 'no-anim'));
      return;
    }

    let lastY = window.scrollY;
    let goingDown = true;
    const show = (el, animate) => {
      if (!animate) el.classList.add('no-anim');
      el.classList.add('is-in');
      io.unobserve(el);
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) show(en.target, goingDown);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    // Instantly reveal anything the reader has already scrolled past.
    const revealPassed = () => {
      els.forEach(el => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().bottom < 0) show(el, false);
      });
    };

    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) goingDown = y > lastY;
      lastY = y;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { revealPassed(); ticking = false; });
      }
    };

    // React renders after the browser's own anchor jump, so honour #hash links on load.
    if (window.location.hash) {
      const t = document.querySelector(window.location.hash);
      if (t) t.scrollIntoView();
      lastY = window.scrollY;
    }

    els.forEach(el => io.observe(el));
    revealPassed();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
}
