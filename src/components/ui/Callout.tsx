import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';

type CalloutVariant = 'reminder' | 'danger' | 'info' | 'note';

export function Callout({
  variant = 'reminder',
  title,
  children,
  className,
}: {
  variant?: CalloutVariant;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  const styles: Record<CalloutVariant, string> = {
    reminder: 'border-l-4 border-l-caution border border-border bg-caution/10',
    danger: 'border-l-4 border-l-danger border border-danger/40 bg-danger/10',
    info: 'border-l-4 border-l-primary border border-border bg-primary-soft',
    note: 'border-l-4 border-l-primary border border-border bg-surface-2',
  };

  const Icon =
    variant === 'danger' ? ShieldAlert : variant === 'reminder' ? AlertTriangle : Info;

  const iconColor =
    variant === 'danger'
      ? 'text-danger'
      : variant === 'reminder'
        ? 'text-caution-text dark:text-caution'
        : 'text-primary';

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className={cn('rounded-xl p-4 sm:p-5 print-break-inside-avoid', styles[variant], className)}
    >
      <div className="flex items-start gap-3">
        <motion.div
          initial={false}
          whileInView={
            reduced || variant !== 'reminder'
              ? {}
              : { scale: [1, 1.15, 1, 1.15, 1] }
          }
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className={cn('mt-0.5 shrink-0', iconColor)}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'font-condensed text-sm font-bold uppercase tracking-wider mb-1',
              iconColor
            )}
          >
            {title}
          </p>
          <div className="text-sm sm:text-base text-text leading-relaxed">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}
