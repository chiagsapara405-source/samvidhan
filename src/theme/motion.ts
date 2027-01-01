import { Easing } from 'react-native';

/**
 * Motion tokens for the app.
 *
 * Conventions (see docs/design-system.md):
 * - Use React Native `Animated` with `useNativeDriver: true` for opacity and transform.
 * - Animate only opacity and transform on Android. Avoid animating layout properties.
 * - Use short durations: press feedback uses opacity, screen content uses `base` or `moderate`.
 * - Do not add continuous or decorative loops.
 * - Respect reduced motion: pass durations through `resolveMotionDuration`, or use
 *   `useReducedMotion()` from `@/hooks/use-reduced-motion`.
 */
export const motion = {
  duration: {
    instant: 0,
    fast: 120,
    quick: 180,
    base: 240,
    moderate: 280,
    slow: 420,
    deliberate: 600,
  },
  easing: {
    standard: Easing.out(Easing.cubic),
    enter: Easing.out(Easing.cubic),
    exit: Easing.in(Easing.cubic),
    inOut: Easing.inOut(Easing.cubic),
    gentle: Easing.bezier(0.22, 0.61, 0.36, 1),
    linear: Easing.linear,
  },
  distance: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 20,
    readerTransition: 28,
  },
  stagger: {
    fast: 32,
    base: 48,
    slow: 64,
  },
  opacity: {
    pressed: 0.72,
    disabled: 0.5,
    hidden: 0,
    visible: 1,
  },
  scale: {
    press: 0.985,
  },
  reducedMotion: {
    duration: 0,
    distance: 0,
  },
} as const;

/** Returns 0 when the user prefers reduced motion, otherwise the given duration. */
export function resolveMotionDuration(milliseconds: number, reduceMotion: boolean): number {
  return reduceMotion ? motion.reducedMotion.duration : milliseconds;
}
