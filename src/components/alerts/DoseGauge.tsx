import { motion, useReducedMotion } from 'framer-motion';

export function DoseGauge({ dose }: { dose: number }) {
  const reduced = useReducedMotion();
  // Map 0..3.0 µSv/h to -90..+90 degrees
  const clamped = Math.min(3.0, Math.max(0, dose));
  const angle = -90 + (clamped / 3.0) * 180;

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 125" className="w-56 h-32 overflow-visible">
        {/* Safe arc (0 - 1.0 -> -90 to -30 deg) */}
        <path
          d="M 20 110 A 90 90 0 0 1 65 32"
          fill="none"
          stroke="var(--safe)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Caution arc (1.0 - 2.0 -> -30 to +30 deg) */}
        <path
          d="M 70 29 A 90 90 0 0 1 150 29"
          fill="none"
          stroke="var(--caution)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Danger arc (2.0 - 3.0 -> +30 to +90 deg) */}
        <path
          d="M 155 32 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="var(--danger)"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Needle */}
        <motion.g
          animate={{ rotate: angle }}
          transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 16 }}
          style={{ originX: '110px', originY: '110px' }}
        >
          <line
            x1="110"
            y1="110"
            x2="110"
            y2="34"
            stroke="var(--text)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="110" cy="110" r="6" fill="var(--text)" />
        </motion.g>
      </svg>
      <div className="font-mono text-sm font-bold text-text -mt-2">
        {dose.toFixed(2)} µSv/h
      </div>
    </div>
  );
}
