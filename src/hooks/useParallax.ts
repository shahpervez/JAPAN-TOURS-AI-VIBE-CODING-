import { useScroll, useTransform, MotionValue } from 'framer-motion';

export function useParallax(speed: number): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [0, 2000], [0, 2000 * speed]);
}
