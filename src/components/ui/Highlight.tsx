import React from 'react';

export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-primary-soft px-1.5 py-0.5 text-primary font-semibold">
      {children}
    </mark>
  );
}
