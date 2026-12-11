import { useSyncExternalStore } from 'react';
import type { Variants } from 'framer-motion';
import { easeInOut, useReducedMotion } from 'framer-motion';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const subscribeToReducedMotion = (onStoreChange: () => void) => {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
};

const getReducedMotionSnapshot = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia(reducedMotionQuery).matches;

export const useReducedMotionPreference = () => {
  const framerPreference = useReducedMotion() ?? false;
  const mediaPreference = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  return framerPreference || mediaPreference;
};

// Page transition variants
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    x: -100,
  },
  in: {
    opacity: 1,
    x: 0,
  },
  out: {
    opacity: 0,
    x: 100,
  },
};

export const pageTransition = {
  type: 'tween' as const,
  ease: easeInOut,
  duration: 0.5,
};

export const reducedPageVariants: Variants = {
  initial: {
    opacity: 1,
    x: 0,
  },
  in: {
    opacity: 1,
    x: 0,
  },
  out: {
    opacity: 1,
    x: 0,
  },
};

export const reducedPageTransition = {
  type: 'tween' as const,
  ease: easeInOut,
  duration: 0,
};

export const useRouteMotion = () => {
  const shouldReduceMotion = useReducedMotionPreference();

  return {
    initial: shouldReduceMotion ? (false as const) : ('initial' as const),
    variants: shouldReduceMotion ? reducedPageVariants : pageVariants,
    transition: shouldReduceMotion ? reducedPageTransition : pageTransition,
  };
};

// Fade transition
export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 },
};

export const fadeTransition = {
  duration: 0.3,
};
