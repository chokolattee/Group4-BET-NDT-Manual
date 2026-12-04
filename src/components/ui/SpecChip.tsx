import React from 'react';
import { cn } from '../../lib/utils';

export function SpecChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-text',
        className
      )}
    >
      {children}
    </span>
  );
}
