import type { Variants } from 'framer-motion';

export const appleEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const softViewport = {
  once: true,
  amount: 0.15,
};

export const sectionReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: appleEase,
    },
  },
};

export const groupReveal: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const itemReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: appleEase,
    },
  },
};

export const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: appleEase,
    },
  },
};
