import React from 'react';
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
    <div className={cn('rounded-xl p-4 sm:p-5 print-break-inside-avoid', styles[variant], className)}>
      <div className="flex items-start gap-3">
        <div className={cn('mt-0.5 shrink-0', iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className={cn('t-label font-bold uppercase mb-1', iconColor)}>{title}</p>
          <div className="t-body text-text">{children}</div>
        </div>
      </div>
    </div>
  );
}
