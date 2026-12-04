export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

export const stagger = (s = 0.06) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: s },
  },
});

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease },
  },
};

export const slideStep = {
  enter: (d: number) => ({ x: d * 40, opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease },
  },
  exit: (d: number) => ({
    x: -d * 40,
    opacity: 0,
    transition: { duration: 0.25, ease },
  }),
};
