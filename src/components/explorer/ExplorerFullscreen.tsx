import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Figure, PartRegion } from '../../types/content';
import { SpecChip } from '../ui/SpecChip';
import { cn } from '../../lib/utils';

export function ExplorerFullscreen({
  figure,
  open,
  onOpenChange,
  selectedPartId,
  onSelectPart,
}: {
  figure: Figure;
  open: boolean;
  onOpenChange: (v: boolean) => void;
  selectedPartId: string | null;
  onSelectPart: (id: string | null) => void;
}) {
  const [labelMode, setLabelMode] = useState<'off' | 'numbers' | 'names'>('numbers');
  const idx = figure.parts.findIndex((p) => p.id === selectedPartId);
  const selectedPart: PartRegion | null = idx >= 0 ? figure.parts[idx] : null;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && figure.parts.length > 0) {
        onSelectPart(figure.parts[(idx + 1) % figure.parts.length].id);
      } else if (e.key === 'ArrowLeft' && figure.parts.length > 0) {
        onSelectPart(figure.parts[(idx - 1 + figure.parts.length) % figure.parts.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, idx, figure.parts, onSelectPart]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-2 sm:inset-5 z-50 flex flex-col rounded-[6px] border border-border bg-surface shadow-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
            <Dialog.Title className="font-serif text-sm sm:text-base font-bold text-text truncate">
              {figure.title}
            </Dialog.Title>
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-[6px] border border-border bg-surface p-0.5 text-xs">
                {(['off', 'numbers', 'names'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setLabelMode(m)}
                    className={cn(
                      'rounded px-2 py-1 capitalize font-medium',
                      labelMode === m ? 'bg-primary text-primary-fg' : 'text-text-muted'
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close fullscreen"
                  className="rounded-[6px] border border-border bg-surface p-1.5 text-text-muted hover:text-text"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_300px] min-h-0">
            <div className="relative bg-bg/70 overflow-hidden flex items-center justify-center">
              <TransformWrapper initialScale={1} minScale={0.8} maxScale={4} centerOnInit>
                {({ zoomIn, zoomOut, resetTransform }) => (
                  <>
                    <div className="absolute top-3 left-3 z-20 flex items-center gap-1 rounded-[6px] border border-border bg-surface/90 p-1">
                      <button
                        type="button"
                        onClick={() => zoomIn()}
                        aria-label="Zoom in"
                        className="rounded p-1.5 hover:bg-surface-2"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => zoomOut()}
                        aria-label="Zoom out"
                        className="rounded p-1.5 hover:bg-surface-2"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => resetTransform()}
                        aria-label="Reset zoom"
                        className="rounded p-1.5 hover:bg-surface-2"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>

                    <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                      <div className="relative inline-block">
                        <img
                          src={figure.src}
                          alt={figure.alt}
                          className="max-h-[72vh] lg:max-h-[80vh] w-auto object-contain select-none"
                        />
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          className="absolute inset-0 h-full w-full pointer-events-none"
                        >
                          {figure.parts.map((p) => {
                            const active = p.id === selectedPartId;
                            if (!p.box) return null;
                            return p.shape === 'ellipse' ? (
                              <ellipse
                                key={p.id}
                                cx={p.box.x + p.box.w / 2}
                                cy={p.box.y + p.box.h / 2}
                                rx={p.box.w / 2}
                                ry={p.box.h / 2}
                                className={cn(
                                  'transition-all',
                                  active
                                    ? 'fill-primary/20 stroke-primary stroke-[0.6]'
                                    : 'fill-transparent stroke-transparent'
                                )}
                              />
                            ) : (
                              <rect
                                key={p.id}
                                x={p.box.x}
                                y={p.box.y}
                                width={p.box.w}
                                height={p.box.h}
                                rx={1}
                                className={cn(
                                  'transition-all',
                                  active
                                    ? 'fill-primary/20 stroke-primary stroke-[0.6]'
                                    : 'fill-transparent stroke-transparent'
                                )}
                              />
                            );
                          })}
                        </svg>

                        {figure.parts.map((p) => {
                          const active = p.id === selectedPartId;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => onSelectPart(active ? null : p.id)}
                              style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
                              className={cn(
                                'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold shadow transition-transform',
                                active
                                  ? 'bg-hivis text-[#14532D] scale-125 ring-2 ring-primary z-20'
                                  : 'bg-primary text-primary-fg hover:scale-110 z-10',
                                labelMode === 'off' && !active && 'opacity-60'
                              )}
                            >
                              {labelMode !== 'off' || active ? p.number : ''}
                              {labelMode === 'names' && (
                                <span className="pointer-events-none absolute left-8 whitespace-nowrap rounded border border-border bg-surface/95 px-2 py-0.5 font-sans text-[11px] font-medium text-text shadow">
                                  {p.name}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </TransformComponent>
                  </>
                )}
              </TransformWrapper>
            </div>

            <div className="border-t lg:border-t-0 lg:border-l border-border bg-surface p-4 overflow-y-auto space-y-4">
              {selectedPart ? (
                <div className="rounded-[6px] border border-primary/40 bg-primary-soft p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-fg">
                      {selectedPart.number}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Previous part"
                        onClick={() =>
                          onSelectPart(
                            figure.parts[(idx - 1 + figure.parts.length) % figure.parts.length].id
                          )
                        }
                        className="rounded border border-border bg-surface p-1 hover:border-primary"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next part"
                        onClick={() =>
                          onSelectPart(figure.parts[(idx + 1) % figure.parts.length].id)
                        }
                        className="rounded border border-border bg-surface p-1 hover:border-primary"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm text-text">{selectedPart.name}</h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {selectedPart.description}
                  </p>
                  {selectedPart.specs && (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPart.specs.map((s) => (
                        <SpecChip key={s}>{s}</SpecChip>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-text-muted">
                  Click any part or pin to inspect its details.
                </p>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
