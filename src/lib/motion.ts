import type { Variants, Transition } from "framer-motion";

/** One easing curve across the whole site, so motion feels like one system. */
export const ease = [0.22, 1, 0.36, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, delay: i * 0.06 },
  }),
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: (i: number = 0) => ({ opacity: 1, transition: { duration: 0.5, ease, delay: i * 0.06 } }),
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

/** Characters/words rise into place — used once, in the hero. */
export const riseWord: Variants = {
  hidden: { y: "110%" },
  show: (i: number = 0) => ({
    y: 0,
    transition: { duration: 0.85, ease, delay: 0.1 + i * 0.055 },
  }),
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
