import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { ChevronLeft, ChevronRight, Eye, EyeOff, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Figure } from '../../types/content';
import { SpecChip } from '../ui/SpecChip';
import { cn } from '../../lib/utils';

export type MediaViewerPayload =
  | { kind: 'figure'; figure: Figure; initialPartId?: string | null }
  | {
      kind: 'image';
      src: string;
      alt: string;
      title: string;
      subtitle?: string;
      description?: string;
      specs?: string[];
      meta?: string[];
    };

export function MediaViewer({
  payload,
  open,
  onOpenChange,
}: {
  payload: MediaViewerPayload | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(false);

  useEffect(() => {
    if (payload?.kind === 'figure') {
      setSelectedPartId(payload.initialPartId ?? null);
    } else {
      setSelectedPartId(null);
    }
  }, [payload]);

  useEffect(() => {
    if (!open || payload?.kind !== 'figure') return;
    const parts = payload.figure.parts;
    const onKeyDown = (e: KeyboardEvent) => {
      if (parts.length === 0) return;
      const idx = parts.findIndex((p) => p.id === selectedPartId);
      if (e.key === 'ArrowRight') {
        setSelectedPartId(parts[(idx + 1) % parts.length].id);
      } else if (e.key === 'ArrowLeft') {
        setSelectedPartId(parts[(idx - 1 + parts.length) % parts.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, payload, selectedPartId]);

  if (!payload) return null;

  const isFigure = payload.kind === 'figure';
  const figure = isFigure ? payload.figure : null;
  const imagePayload = payload.kind === 'image' ? payload : null;
  const selectedIdx = figure ? figure.parts.findIndex((p) => p.id === selectedPartId) : -1;
  const selectedPart = figure && selectedIdx >= 0 ? figure.parts[selectedIdx] : null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col lg:grid lg:grid-cols-[1fr_360px] overflow-hidden">
          <Dialog.Title className="sr-only">
            {isFigure ? figure!.title : payload.title}
          </Dialog.Title>

          {/* Left / Top: Image Stage */}
          <div className="relative h-[60vh] lg:h-full bg-black/40 flex items-center justify-center overflow-hidden">
            <TransformWrapper
              initialScale={isFigure && selectedPart ? 2 : 1}
              minScale={0.8}
              maxScale={4}
              centerOnInit
            >
              {({ zoomIn, zoomOut, resetTransform }) => (
                <>
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 p-1 text-white backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => zoomIn()}
                      aria-label="Zoom in"
                      className="rounded p-2 hover:bg-white/10"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => zoomOut()}
                      aria-label="Zoom out"
                      className="rounded p-2 hover:bg-white/10"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => resetTransform()}
                      aria-label="Reset zoom"
                      className="rounded p-2 hover:bg-white/10"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    {isFigure && (
                      <button
                        type="button"
                        onClick={() => setShowLabels((s) => !s)}
                        aria-label="Show all labels"
                        className="rounded p-2 hover:bg-white/10"
                      >
                        {showLabels ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    )}
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close viewer"
                      className="lg:hidden absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>

                  <TransformComponent
                    wrapperClass="!w-full !h-full"
                    contentClass="!w-full !h-full flex items-center justify-center p-4"
                  >
                    {isFigure && figure ? (
                      <div
                        style={{ aspectRatio: `${figure.width} / ${figure.height}` }}
                        className="relative max-h-[54vh] lg:max-h-[86vh] w-auto"
                      >
                        <img
                          src={figure.src}
                          alt={figure.alt}
                          width={figure.width}
                          height={figure.height}
                          className="h-full w-full block select-none"
                        />
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          className="absolute inset-0 h-full w-full pointer-events-none"
                        >
                          {figure.parts.map((p) => {
                            const active = p.id === selectedPartId;
                            if (!p.box || !active) return null;
                            return p.shape === 'ellipse' ? (
                              <ellipse
                                key={p.id}
                                cx={p.box.x + p.box.w / 2}
                                cy={p.box.y + p.box.h / 2}
                                rx={p.box.w / 2}
                                ry={p.box.h / 2}
                                fill="transparent"
                                stroke="var(--primary)"
                                strokeWidth="0.6"
                              />
                            ) : (
                              <rect
                                key={p.id}
                                x={p.box.x}
                                y={p.box.y}
                                width={p.box.w}
                                height={p.box.h}
                                rx={1}
                                fill="transparent"
                                stroke="var(--primary)"
                                strokeWidth="0.6"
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
                              onClick={() => setSelectedPartId(active ? null : p.id)}
                              aria-label={`Part ${p.number}: ${p.name}`}
                              style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
                              className="absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center"
                            >
                              <span
                                className={cn(
                                  'h-3.5 w-3.5 rounded-full border-2 border-white shadow transition-transform',
                                  active ? 'bg-hivis scale-125' : 'bg-primary hover:scale-125'
                                )}
                              />
                              {showLabels && (
                                <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-text shadow">
                                  {p.number}. {p.name}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : imagePayload ? (
                      <img
                        src={imagePayload.src}
                        alt={imagePayload.alt}
                        className="max-h-[54vh] lg:max-h-[84vh] w-auto object-contain select-none"
                      />
                    ) : null}
                  </TransformComponent>
                </>
              )}
            </TransformWrapper>
          </div>

          {/* Right / Bottom: Info Panel */}
          <div className="h-[40vh] lg:h-full border-t lg:border-t-0 lg:border-l border-border bg-surface p-5 overflow-y-auto flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    {isFigure ? figure!.shortTitle : payload.subtitle ?? 'Details'}
                  </p>
                  <h3 className="font-display text-lg font-bold text-text mt-0.5">
                    {isFigure ? figure!.title : payload.title}
                  </h3>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close viewer"
                    className="hidden lg:flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-text hover:border-primary"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>

              {isFigure && figure ? (
                <>
                  {selectedPart ? (
                    <div className="rounded-xl border border-primary/40 bg-primary-soft p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-fg">
                          {selectedPart.number}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label="Previous part"
                            onClick={() =>
                              setSelectedPartId(
                                figure.parts[
                                  (selectedIdx - 1 + figure.parts.length) % figure.parts.length
                                ].id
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
                              setSelectedPartId(
                                figure.parts[(selectedIdx + 1) % figure.parts.length].id
                              )
                            }
                            className="rounded border border-border bg-surface p-1 hover:border-primary"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-display text-base font-bold text-text">
                        {selectedPart.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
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
                      Select any marker or part below to inspect its description.
                    </p>
                  )}

                  <ul className="space-y-1">
                    {figure.parts.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedPartId(p.id)}
                          className={cn(
                            'w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors',
                            selectedPartId === p.id
                              ? 'bg-primary-soft text-primary font-semibold'
                              : 'text-text hover:bg-surface-2'
                          )}
                        >
                          <span className="font-mono text-[11px] opacity-75">{p.number}.</span>
                          <span className="truncate">{p.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : imagePayload ? (
                <div className="space-y-3">
                  {imagePayload.description && (
                    <p className="text-sm text-text-muted leading-relaxed">
                      {imagePayload.description}
                    </p>
                  )}
                  {imagePayload.specs && imagePayload.specs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {imagePayload.specs.map((s) => (
                        <SpecChip key={s}>{s}</SpecChip>
                      ))}
                    </div>
                  )}
                  {imagePayload.meta && imagePayload.meta.length > 0 && (
                    <ul className="space-y-1 text-xs text-text-muted list-disc list-inside">
                      {imagePayload.meta.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
