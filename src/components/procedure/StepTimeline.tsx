import { motion, useReducedMotion } from 'framer-motion';
import type { ProcedureStep } from '../../types/content';
import { fadeUp, stagger } from '../../lib/motion';

export function StepTimeline({ steps }: { steps: ProcedureStep[] }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={reduced ? undefined : stagger(0.06)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="relative space-y-6 pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-border"
    >
      {steps.map((s) => (
        <motion.div
          key={s.step}
          id={`step-${s.step}`}
          variants={reduced ? undefined : fadeUp}
          className="relative rounded-xl border border-border bg-surface p-4 sm:p-5 shadow-sm scroll-mt-24"
        >
          <span className="absolute -left-[25px] top-5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-fg font-mono text-xs font-bold">
            {s.step}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-4 items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-condensed text-sm font-bold uppercase tracking-wider text-primary">
                  Step {String(s.step).padStart(2, '0')}
                </span>
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">
                  {s.phase}
                </span>
              </div>
              <p className="text-base text-text">{s.instruction}</p>
              <p className="text-xs text-text-muted">Focus: {s.focusLabel}</p>
            </div>
            <div className="flex gap-2">
              {s.photos.map((photo) => (
                <img
                  key={photo}
                  src={photo}
                  alt={`Step ${s.step}`}
                  loading="lazy"
                  className="h-28 w-full rounded-lg border border-border bg-surface-2 object-contain"
                />
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
