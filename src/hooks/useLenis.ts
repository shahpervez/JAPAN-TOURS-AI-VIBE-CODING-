import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

/**
 * Production Lenis smooth scroll hook.
 * 
 * - duration: 1.2 for cinematic pacing
 * - Custom exponential easing for natural deceleration
 * - smoothTouch disabled (mobile keeps native scroll for perf)
 * - Dispatches native scroll events so Framer Motion's useScroll
 *   continues to work correctly with Lenis
 * - Properly cancels RAF on unmount to prevent memory leaks
 * - Respects prefers-reduced-motion
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    lenisRef.current = lenis;

    // Dispatch native scroll event so Framer Motion's useScroll
    // picks up Lenis-driven scroll position changes
    lenis.on('scroll', () => {
      window.dispatchEvent(new Event('scroll'));
    });

    function raf(time: number) {
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    }

    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
