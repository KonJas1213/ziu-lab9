import type { Variants } from 'framer-motion';

export const MICRO_DURATION = 0.2;
export const PAGE_DURATION = 0.28;
export const PAGE_EXIT_DURATION = 0.18;
export const STAGGER_DELAY = 0.08;
export const STAGGER_CHILD_DELAY = 0.1;
export const TOAST_SPRING_STIFFNESS = 300;
export const TOAST_SPRING_DAMPING = 24;
export const TOAST_EXIT_DURATION = 0.18;

export const pageVariants = {
  initial: { opacity: 0, x: -16 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: PAGE_DURATION, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: { duration: PAGE_EXIT_DURATION, ease: 'easeIn' },
  },
};

export const pageVariantsReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

export const listContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: STAGGER_DELAY, delayChildren: STAGGER_CHILD_DELAY },
  },
};

export const listItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};

export const listItemVariantsReduced = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

export const toastVariants: Variants = {
  initial: { opacity: 0, x: 48, scale: 0.9 },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: TOAST_SPRING_STIFFNESS,
      damping: TOAST_SPRING_DAMPING,
    },
  },
  exit: {
    opacity: 0,
    x: 48,
    scale: 0.85,
    transition: { duration: TOAST_EXIT_DURATION },
  },
};

export const toastVariantsReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

export const modalBackdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export const modalCardVariants = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.98,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
};
