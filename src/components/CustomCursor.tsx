import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * CustomCursor — Two-state cinematic cursor.
 * 
 * Default: 8px solid dot following mouse with smooth lerp (~0.15 lag)
 * Hover:   32px outlined circle (1px border, no fill) on interactive elements
 * 
 * Uses mix-blend-mode: difference for universal background visibility.
 * Hidden on mobile (< 768px) and when prefers-reduced-motion is set.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Check if we should show cursor (desktop only, no reduced motion)
  const shouldShow = useCallback(() => {
    if (typeof window === 'undefined') return false;
    if (window.innerWidth < 768) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    // Only show on devices with fine pointer (mouse, trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) return false;
    return true;
  }, []);

  useEffect(() => {
    if (!shouldShow()) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseEnterInteractive = () => setIsHovering(true);
    const onMouseLeaveInteractive = () => setIsHovering(false);

    // Track interactive elements
    const interactiveSelector =
      'a, button, [data-cursor="pointer"], input, textarea, select, [role="button"]';

    const addListeners = () => {
      const elements = document.querySelectorAll(interactiveSelector);
      elements.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
      return elements;
    };

    // Initial binding
    let boundElements = addListeners();

    // Re-bind on DOM changes (e.g. route changes, dynamic content)
    const observer = new MutationObserver(() => {
      // Clean up old
      boundElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
      // Re-bind
      boundElements = addListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Lerp animation loop
    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      // Dot follows with slight lag (0.15)
      dotPos.current.x = lerp(dotPos.current.x, mousePos.current.x, 0.15);
      dotPos.current.y = lerp(dotPos.current.y, mousePos.current.y, 0.15);

      // Ring follows with more lag (0.1) for trailing effect
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.1);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.1);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    // Handle resize — hide if viewport becomes mobile
    const onResize = () => {
      if (window.innerWidth < 768) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      boundElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [shouldShow]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot cursor — 8px solid, default state */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? '0px' : '8px',
          height: isHovering ? '0px' : '8px',
          backgroundColor: '#fff',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'width 0.3s ease, height 0.3s ease',
          willChange: 'transform',
        }}
      />
      {/* Ring cursor — 32px outlined circle, hover state */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? '32px' : '8px',
          height: isHovering ? '32px' : '8px',
          border: isHovering ? '1px solid #fff' : '0px solid transparent',
          backgroundColor: 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          mixBlendMode: 'difference',
          transition: 'width 0.3s ease, height 0.3s ease, border 0.3s ease',
          willChange: 'transform',
        }}
      />
    </>
  );
}
