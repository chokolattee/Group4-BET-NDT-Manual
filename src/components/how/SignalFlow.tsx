import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { signalStages } from '../../data/stages';
import { useExplorer } from '../explorer/ExplorerContext';
import { SpecChip } from '../ui/SpecChip';
import { cn } from '../../lib/utils';

export function SignalFlow() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const { jumpToPart } = useExplorer();

  const current = signalStages[activeIndex];

  return (
    <div className="space-y-6">
      {/* Horizontal SVG Signal-Flow Diagram */}
      <div className="rounded-[6px] border border-border bg-surface p-4 overflow-x-auto">
        <div className="min-w-[600px] relative">
          <svg viewBox="0 0 700 48" className="w-full h-12">
            <line
              x1="40"
              y1="24"
              x2="660"
              y2="24"
              stroke="var(--border)"
              strokeWidth="2"
            />
            {!reduced && (
              <motion.circle
                r="4"
                cy="24"
                fill="var(--primary)"
                initial={{ cx: 40 }}
                animate={{ cx: 660 }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
            {signalStages.map((s, idx) => {
              const cx = 40 + idx * 103.3;
              const active = idx === activeIndex;
              return (
                <g
                  key={s.code}
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy="24"
                    r={active ? 14 : 11}
                    fill={active ? 'var(--primary)' : 'var(--surface-2)'}
                    stroke="var(--primary)"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y="28"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="bold"
                    fill={active ? 'var(--primary-fg)' : 'var(--text)'}
                  >
                    {s.code}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="grid grid-cols-7 text-center text-[11px] font-medium text-text-muted mt-1">
            {signalStages.map((s, idx) => (
              <button
                key={s.code}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'truncate px-1',
                  idx === activeIndex ? 'text-primary font-semibold' : ''
                )}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stage Card */}
      <div className="rounded-[6px] border border-border border-l-4 border-l-primary bg-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-condensed text-lg font-bold uppercase tracking-wider text-primary">
              STAGE {current.code}
            </span>
            <h3 className="text-xl font-bold text-text">{current.title}</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {current.specChips.map((chip) => (
              <SpecChip key={chip}>{chip}</SpecChip>
            ))}
          </div>
        </div>

        <p className="font-condensed text-sm font-bold uppercase tracking-wider text-text-muted">
          {current.actionLine}
        </p>
        <p className="text-sm sm:text-base text-text leading-relaxed">{current.description}</p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap gap-1.5 text-xs text-text-muted">
            <span className="font-semibold text-text">Parts:</span>
            {current.parts.map((p) => (
              <span key={p} className="rounded bg-surface-2 px-2 py-0.5 border border-border">
                {p}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => jumpToPart(current.relatedFigureId, current.relatedPartId)}
            className="inline-flex items-center gap-1 rounded-[6px] bg-primary px-3.5 py-2 text-xs font-semibold text-primary-fg hover:opacity-95"
          >
            <span>Inspect Stage {current.code}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Stage Navigator 01-07 */}
      <div className="flex flex-wrap gap-1.5">
        {signalStages.map((s, idx) => (
          <button
            key={s.code}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={cn(
              'rounded-[6px] border px-3 py-1.5 font-mono text-xs font-bold transition-colors',
              idx === activeIndex
                ? 'border-primary bg-primary text-primary-fg'
                : 'border-border bg-surface text-text-muted hover:text-text'
            )}
          >
            {s.code} · {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
