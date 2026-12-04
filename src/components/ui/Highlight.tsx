import React from 'react';

export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-hivis/40 px-1 py-0.5 text-text font-medium">
      {children}
    </mark>
  );
}
