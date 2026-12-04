export const ease = [0.22, 1, 0.36, 1] as const;

export const durations = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
} as const;

export const viewportOnce = {
  once: true,
  amount: 0.3,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: durations.base, ease },
  },
};

export const slideX = (dir: number) => ({
  enter: { x: dir * 48, opacity: 0 },
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: durations.base, ease },
  },
  exit: {
    x: -dir * 48,
    opacity: 0,
    transition: { duration: durations.fast, ease },
  },
});

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: durations.base, ease },
  },
};

export const stagger = (s = 0.1) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: s },
  },
});

export const cardHover = {
  y: -3,
  transition: { duration: 0.2, ease },
};

export const buttonTap = {
  scale: 0.97,
  transition: { duration: 0.12, ease },
};
