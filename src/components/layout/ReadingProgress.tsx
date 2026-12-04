import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ReadingProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="no-print fixed top-0 left-0 right-0 z-50 h-[2px] w-full bg-border/40 pointer-events-none">
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-primary-strong via-primary to-hivis"
        style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      />
    </div>
  );
}
