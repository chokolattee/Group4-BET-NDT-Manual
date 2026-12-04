import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function Tilt3D({
  src,
  alt,
  className = 'h-28 w-auto',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 24);
    rotateY.set(px * 24);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 900 }}
      className="relative flex h-32 w-full items-center justify-center rounded-xl bg-surface p-2"
    >
      {/* Radial accent glow plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-20 w-20 rounded-full bg-primary/20 blur-xl"
      />
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        className="relative flex items-center justify-center"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.45))' }}
          className={`object-contain ${className}`}
        />
      </motion.div>
    </div>
  );
}
