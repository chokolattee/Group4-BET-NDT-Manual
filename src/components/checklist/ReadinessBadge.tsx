import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';

export function ReadinessBadge({
  checkedCount,
  totalCount,
}: {
  checkedCount: number;
  totalCount: number;
}) {
  const reduced = useReducedMotion();
  const status =
    checkedCount === 0
      ? 'not-ready'
      : checkedCount < totalCount
        ? 'in-progress'
        : 'ready';

  const config = {
    'not-ready': {
      label: 'Not Ready',
      icon: ShieldAlert,
      classes: 'border-danger/40 bg-danger/10 text-danger',
    },
    'in-progress': {
      label: 'In Progress',
      icon: Clock,
      classes: 'border-caution/50 bg-caution/15 text-caution-text dark:text-caution',
    },
    ready: {
      label: 'Ready for Operation',
      icon: CheckCircle2,
      classes: 'border-safe/50 bg-safe/15 text-safe',
    },
  }[status];

  const Icon = config.icon;

  return (
    <motion.div
      key={status}
      initial={reduced ? { opacity: 1 } : { scale: 0.94, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
      aria-live="polite"
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-condensed text-sm font-bold uppercase tracking-wider',
        config.classes
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{config.label}</span>
      <span className="font-mono text-xs opacity-80">
        ({checkedCount}/{totalCount})
      </span>
    </motion.div>
  );
}
