import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProcedurePhase, ProcedureStep } from '../../types/content';
import { slideStep } from '../../lib/motion';
import { cn } from '../../lib/utils';

const phases: { label: ProcedurePhase; range: [number, number] }[] = [
  { label: 'Assembly', range: [1, 3] },
  { label: 'Start-up', range: [4, 5] },
  { label: 'Operation', range: [6, 7] },
  { label: 'Shutdown', range: [8, 8] },
  { label: 'Storage', range: [9, 9] },
];

export function StepGuided({
  steps,
  completed,
  onToggleComplete,
}: {
  steps: ProcedureStep[];
  completed: number[];
  onToggleComplete: (step: number) => void;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = steps[index];
  const allDone = completed.length === steps.length;

  const goTo = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= steps.length) return;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(index + 1);
      if (e.key === 'ArrowLeft') goTo(index - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index]);

  return (
    <div className="space-y-6">
      {/* Phase chips */}
      <div className="flex flex-wrap gap-2">
        {phases.map((p) => {
          const active = current.phase === p.label;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => goTo(p.range[0] - 1)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                active
                  ? 'border-primary bg-primary text-primary-fg'
                  : 'border-border bg-surface text-text-muted hover:text-text'
              )}
            >
              {p.label} ({p.range[0]}
              {p.range[1] !== p.range[0] ? `–${p.range[1]}` : ''})
            </button>
          );
        })}
      </div>

      {/* 9-node progress rail */}
      <div className="flex items-center justify-between gap-1 overflow-x-auto py-1">
        {steps.map((s, i) => {
          const isCurrent = i === index;
          const isDone = completed.includes(s.step);
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to step ${s.step}`}
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold border transition-all',
                isCurrent
                  ? 'border-primary bg-primary text-primary-fg scale-110 shadow'
                  : isDone
                    ? 'border-safe bg-safe/15 text-safe'
                    : 'border-border bg-surface text-text-muted hover:border-primary'
              )}
            >
              {isDone && !isCurrent ? <Check className="h-3.5 w-3.5" /> : s.step}
            </button>
          );
        })}
      </div>

      {/* Step Frame */}
      <div className="overflow-hidden rounded-2xl border-2 border-primary/30 bg-surface shadow-sm">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.step}
            custom={direction}
            variants={reduced ? undefined : slideStep}
            initial={reduced ? { opacity: 0 } : 'enter'}
            animate={reduced ? { opacity: 1 } : 'center'}
            exit={reduced ? { opacity: 0 } : 'exit'}
            className="grid grid-cols-1 lg:grid-cols-2"
          >
            {/* Photo(s) with focus point */}
            <div className="relative bg-surface-2 p-4 flex items-center justify-center gap-3 min-h-[260px]">
              {current.photos.map((photo, pIdx) => (
                <div key={photo} className="relative flex-1 overflow-hidden rounded-xl border border-border bg-surface">
                  <motion.img
                    src={photo}
                    alt={`Step ${current.step}: ${current.focusLabel}`}
                    initial={reduced ? undefined : { scale: 1.04 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-56 sm:h-64 object-contain"
                  />
                  {pIdx === 0 && (
                    <div
                      style={{
                        left: `${current.focusPoint.x}%`,
                        top: `${current.focusPoint.y}%`,
                      }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <span className="block h-7 w-7 rounded-full border-2 border-hivis bg-primary/25 shadow-lg" />
                    </div>
                  )}
                </div>
              ))}
              <span className="absolute bottom-3 left-3 rounded-md bg-surface/90 border border-border px-2.5 py-1 text-[11px] font-medium text-text shadow">
                Focus: {current.focusLabel}
              </span>
            </div>

            {/* Instruction */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-condensed text-2xl font-bold tracking-wider text-primary">
                    STEP {String(current.step).padStart(2, '0')} / 09
                  </span>
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                    {current.phase}
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-medium text-text leading-relaxed">
                  {current.instruction}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => onToggleComplete(current.step)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors',
                    completed.includes(current.step)
                      ? 'border-safe bg-safe/15 text-safe'
                      : 'border-border bg-surface-2 text-text hover:border-primary'
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{completed.includes(current.step) ? 'Completed' : 'Mark as done'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => goTo(index - 1)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text disabled:opacity-40 hover:border-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={index === steps.length - 1}
                    onClick={() => goTo(index + 1)}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-fg disabled:opacity-40 hover:opacity-95"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {allDone && (
        <div className="rounded-xl border border-safe/40 bg-safe/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-safe">All 9 procedure steps completed.</p>
            <p className="text-sm text-text-muted">
              Proceed to the Pre-Use Checklist before operating the system.
            </p>
          </div>
          <Link
            to="/checklist"
            className="rounded-lg bg-safe px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
          >
            Open Pre-Use Checklist →
          </Link>
        </div>
      )}
    </div>
  );
}
