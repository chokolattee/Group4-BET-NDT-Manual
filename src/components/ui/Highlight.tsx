import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Highlight({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <mark className="rounded bg-hivis/40 px-1 py-0.5 text-text font-medium">
        {children}
      </mark>
    );
  }

  return (
    <motion.mark
      initial={{ backgroundSize: '0% 100%' }}
      whileInView={{ backgroundSize: '100% 100%' }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backgroundImage: 'linear-gradient(to right, var(--hivis), var(--hivis))',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'left center',
      }}
      className="rounded px-1 py-0.5 text-[#14532D] dark:text-[#0F1A14] font-medium bg-transparent"
    >
      {children}
    </motion.mark>
  );
}
