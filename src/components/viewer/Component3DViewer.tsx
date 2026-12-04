import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { systemComponents } from '../../data/components';
import { img } from '../../lib/asset';
import { cn } from '../../lib/utils';

export function Component3DViewer({
  initialIndex,
  open,
  onOpenChange,
}: {
  initialIndex: number;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % systemComponents.length);
      if (e.key === 'ArrowLeft')
        setIndex((i) => (i - 1 + systemComponents.length) % systemComponents.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const comp = systemComponents[index];
  const prevIdx = (index - 1 + systemComponents.length) % systemComponents.length;
  const nextIdx = (index + 1) % systemComponents.length;

  const getSrc = (idx: number) => {
    const c = systemComponents[idx];
    return img(c.image.replace('components/', 'components/cutout/').replace('.png', '.webp'));
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-md" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8 overflow-y-auto">
          <Dialog.Title className="sr-only">
            {comp.number}. {comp.name}
          </Dialog.Title>

          {/* Top bar */}
          <div className="flex items-center justify-between">
            <span className="t-label t-num uppercase text-text-muted">
              Component {String(comp.number).padStart(2, '0')} / {systemComponents.length}
            </span>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close component viewer"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-text hover:border-primary transition-colors duration-150"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Center card + side cards */}
          <div className="relative my-auto flex items-center justify-center gap-6 py-6">
            <button
              type="button"
              aria-label="Previous component"
              onClick={() => setIndex(prevIdx)}
              className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text shadow-md hover:border-primary transition-colors duration-150"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Left neighbor */}
            <button
              type="button"
              onClick={() => setIndex(prevIdx)}
              className="hidden lg:flex w-56 h-44 shrink-0 scale-80 opacity-40 rounded-xl border border-border bg-white p-4 items-center justify-center hover:opacity-60 transition-opacity duration-150"
            >
              <img
                src={getSrc(prevIdx)}
                onError={(e) => {
                  e.currentTarget.src = img(systemComponents[prevIdx].image);
                  e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                }}
                alt={systemComponents[prevIdx].name}
                className="h-full w-full object-contain"
              />
            </button>

            {/* Center card */}
            <div className="w-full max-w-[560px] flex flex-col items-center text-center space-y-5">
              <div className="w-full h-[300px] sm:h-[420px] rounded-[14px] border border-border bg-white p-6 flex items-center justify-center">
                <img
                  src={getSrc(index)}
                  onError={(e) => {
                    e.currentTarget.src = img(comp.image);
                    e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                  }}
                  alt={comp.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-2.5 max-w-[640px]">
                <span className="t-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-fg">
                  {comp.number}
                </span>
                <h3 className="text-[26px] font-bold leading-tight text-text">{comp.name}</h3>
                <p className="text-[18px] font-normal leading-[1.7] text-text-muted">
                  {comp.description}
                </p>
                {comp.specs && (
                  <p className="t-num text-[16px] font-medium text-text pt-1">{comp.specs}</p>
                )}
              </div>
            </div>

            {/* Right neighbor */}
            <button
              type="button"
              onClick={() => setIndex(nextIdx)}
              className="hidden lg:flex w-56 h-44 shrink-0 scale-80 opacity-40 rounded-xl border border-border bg-white p-4 items-center justify-center hover:opacity-60 transition-opacity duration-150"
            >
              <img
                src={getSrc(nextIdx)}
                onError={(e) => {
                  e.currentTarget.src = img(systemComponents[nextIdx].image);
                  e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                }}
                alt={systemComponents[nextIdx].name}
                className="h-full w-full object-contain"
              />
            </button>

            <button
              type="button"
              aria-label="Next component"
              onClick={() => setIndex(nextIdx)}
              className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text shadow-md hover:border-primary transition-colors duration-150"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* 13-thumbnail row */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 no-scrollbar">
            {systemComponents.map((c, idx) => (
              <button
                key={c.number}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={c.name}
                className={cn(
                  'h-12 w-12 shrink-0 rounded-lg border bg-white p-1.5 transition-colors duration-150',
                  idx === index
                    ? 'border-primary ring-2 ring-primary'
                    : 'border-border opacity-60 hover:opacity-100'
                )}
              >
                <img
                  src={getSrc(idx)}
                  onError={(e) => {
                    e.currentTarget.src = img(c.image);
                    e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                  }}
                  alt={c.name}
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
