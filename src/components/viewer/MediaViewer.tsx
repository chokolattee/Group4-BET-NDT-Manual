import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useReducedMotion } from 'motion/react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { ChevronLeft, ChevronRight, Eye, EyeOff, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Figure } from '../../types/content';
import { systemComponents } from '../../data/components';
import { alertLevels } from '../../data/alertLevels';
import { procedureSteps } from '../../data/procedure';
import { img } from '../../lib/asset';
import { SpecChip } from '../ui/SpecChip';
import { cn } from '../../lib/utils';

export type MediaViewerPayload =
  | { kind: 'figure'; figure: Figure; initialPartId?: string | null }
  | { kind: 'alert'; initialIndex: number }
  | { kind: 'step'; initialStepIndex: number; initialPhotoIndex?: number }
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
  const reduced = useReducedMotion();
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(false);
  const [alertIdx, setAlertIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [stepPhotoIdx, setStepPhotoIdx] = useState(0);

  useEffect(() => {
    if (!payload) return;
    if (payload.kind === 'figure') {
      setSelectedPartId(payload.initialPartId ?? null);
    } else if (payload.kind === 'alert') {
      setAlertIdx(payload.initialIndex);
    } else if (payload.kind === 'step') {
      setStepIdx(payload.initialStepIndex);
      setStepPhotoIdx(payload.initialPhotoIndex ?? 0);
    }
  }, [payload]);

  useEffect(() => {
    if (!open || !payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (payload.kind === 'figure') {
        const parts = payload.figure.parts;
        if (parts.length === 0) return;
        const idx = parts.findIndex((p) => p.id === selectedPartId);
        if (e.key === 'ArrowRight') setSelectedPartId(parts[(idx + 1) % parts.length].id);
        if (e.key === 'ArrowLeft')
          setSelectedPartId(parts[(idx - 1 + parts.length) % parts.length].id);
      } else if (payload.kind === 'alert') {
        if (e.key === 'ArrowRight') setAlertIdx((i) => (i + 1) % alertLevels.length);
        if (e.key === 'ArrowLeft')
          setAlertIdx((i) => (i - 1 + alertLevels.length) % alertLevels.length);
      } else if (payload.kind === 'step') {
        const photos = procedureSteps[stepIdx].photos;
        if (e.shiftKey && photos.length > 1) {
          if (e.key === 'ArrowRight') setStepPhotoIdx((p) => (p + 1) % photos.length);
          if (e.key === 'ArrowLeft')
            setStepPhotoIdx((p) => (p - 1 + photos.length) % photos.length);
        } else {
          if (e.key === 'ArrowRight') {
            setStepIdx((i) => (i + 1) % procedureSteps.length);
            setStepPhotoIdx(0);
          }
          if (e.key === 'ArrowLeft') {
            setStepIdx((i) => (i - 1 + procedureSteps.length) % procedureSteps.length);
            setStepPhotoIdx(0);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, payload, selectedPartId, stepIdx]);

  if (!payload) return null;

  const isFigure = payload.kind === 'figure';
  const isAlert = payload.kind === 'alert';
  const isStep = payload.kind === 'step';
  const figure = isFigure ? payload.figure : null;
  const activeAlert = isAlert ? alertLevels[alertIdx] : null;
  const activeStep = isStep ? procedureSteps[stepIdx] : null;
  const imagePayload = payload.kind === 'image' ? payload : null;

  const selectedIdx = figure ? figure.parts.findIndex((p) => p.id === selectedPartId) : -1;
  const selectedPart = figure && selectedIdx >= 0 ? figure.parts[selectedIdx] : null;

  const titleText = isFigure
    ? figure!.title
    : isAlert
      ? activeAlert!.name
      : isStep
        ? `Step ${activeStep!.step} of ${procedureSteps.length}`
        : imagePayload!.title;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 0.92 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-black backdrop-blur-md"
          />
        </Dialog.Overlay>
        <Dialog.Content asChild>
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col lg:grid lg:grid-cols-[1fr_clamp(440px,34vw,560px)] overflow-hidden"
          >
          <Dialog.Title className="sr-only">{titleText}</Dialog.Title>

          {/* Left / Top: Image Stage */}
          <div className="relative h-[60vh] lg:h-full bg-black/40 flex items-center justify-center overflow-hidden">
            {(isAlert || isStep) && (
              <span className="t-num absolute top-4 right-16 lg:right-4 z-20 rounded-lg border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-semibold text-white">
                {isAlert
                  ? `${alertIdx + 1} / ${alertLevels.length}`
                  : `${stepIdx + 1} / ${procedureSteps.length}`}
              </span>
            )}

            {(isAlert || isStep) && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => {
                    if (isAlert) setAlertIdx((i) => (i - 1 + alertLevels.length) % alertLevels.length);
                    if (isStep) {
                      setStepIdx((i) => (i - 1 + procedureSteps.length) % procedureSteps.length);
                      setStepPhotoIdx(0);
                    }
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-primary"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => {
                    if (isAlert) setAlertIdx((i) => (i + 1) % alertLevels.length);
                    if (isStep) {
                      setStepIdx((i) => (i + 1) % procedureSteps.length);
                      setStepPhotoIdx(0);
                    }
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-primary"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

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
                    contentClass="!w-full !h-full flex items-center justify-center p-8"
                  >
                    {isFigure && figure ? (
                      <div
                        style={{ aspectRatio: `${figure.width} / ${figure.height}` }}
                        className="relative max-h-[52vh] lg:max-h-[84vh] w-auto"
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
                    ) : isAlert && activeAlert ? (
                      <img
                        src={img(activeAlert.image)}
                        alt={activeAlert.alt}
                        className="max-h-[52vh] lg:max-h-[82vh] w-auto object-contain select-none"
                      />
                    ) : isStep && activeStep ? (
                      <div className="flex flex-col items-center gap-3">
                        <img
                          src={img(activeStep.photos[stepPhotoIdx] ?? activeStep.photos[0])}
                          alt={`Step ${activeStep.step}`}
                          className="max-h-[48vh] lg:max-h-[78vh] w-auto object-contain select-none"
                        />
                        {activeStep.photos.length > 1 && (
                          <div className="flex items-center gap-2">
                            {activeStep.photos.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setStepPhotoIdx(idx)}
                                className={cn(
                                  'h-2.5 w-2.5 rounded-full',
                                  idx === stepPhotoIdx ? 'bg-primary' : 'bg-white/40'
                                )}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ) : imagePayload ? (
                      <img
                        src={imagePayload.src}
                        alt={imagePayload.alt}
                        className="max-h-[52vh] lg:max-h-[82vh] w-auto object-contain select-none"
                      />
                    ) : null}
                  </TransformComponent>
                </>
              )}
            </TransformWrapper>
          </div>

          {/* Right / Bottom: Info Panel */}
          <div className="h-[40vh] lg:h-full border-t lg:border-t-0 lg:border-l border-border bg-surface p-6 lg:p-8 overflow-y-auto flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="t-label text-primary">
                    {isFigure
                      ? figure!.shortTitle
                      : isAlert
                        ? activeAlert!.doseRange
                        : isStep
                          ? `Step ${activeStep!.step} of ${procedureSteps.length}`
                          : imagePayload?.subtitle ?? 'Details'}
                  </p>
                  <h3 className="text-[26px] font-bold leading-tight text-text mt-1">
                    {titleText}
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
                    <div className="rounded-xl border border-primary/40 bg-primary-soft p-5 space-y-3">
                      {(figure.id === 'fig-4a' || figure.id === 'fig-4b') && (() => {
                        const comp = systemComponents.find((c) => c.number === selectedPart.number);
                        if (!comp) return null;
                        const cutoutSrc = img(
                          comp.image.replace('components/', 'components/cutout/').replace('.png', '.webp')
                        );
                        return (
                          <div className="flex h-32 items-center justify-center rounded-lg bg-white p-3">
                            <img
                              src={cutoutSrc}
                              onError={(e) => {
                                e.currentTarget.src = img(comp.image);
                                e.currentTarget.className = 'h-full w-auto object-contain mix-blend-multiply';
                              }}
                              alt={comp.name}
                              className="h-full w-auto object-contain"
                            />
                          </div>
                        );
                      })()}

                      <div className="flex items-center justify-between">
                        <span className="t-num inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-fg">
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
                            className="rounded border border-border bg-surface p-1.5 hover:border-primary"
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
                            className="rounded border border-border bg-surface p-1.5 hover:border-primary"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="text-[26px] font-bold leading-tight text-text">
                        {selectedPart.name}
                      </h4>
                      <p className="text-[18px] font-normal leading-[1.7] max-w-[60ch] text-text-muted">
                        {selectedPart.description}
                      </p>
                      {selectedPart.specs && (
                        <div className="flex flex-wrap gap-1.5 text-[16px] font-medium">
                          {selectedPart.specs.map((s) => (
                            <SpecChip key={s} className="text-[16px] font-medium">
                              {s}
                            </SpecChip>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-text-muted">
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
                            'w-full flex items-center gap-2.5 rounded-lg px-3 py-3 text-left text-[16px] font-medium transition-colors',
                            selectedPartId === p.id
                              ? 'bg-primary-soft text-primary font-semibold'
                              : 'text-text hover:bg-surface-2'
                          )}
                        >
                          <span className="t-num opacity-75">{p.number}.</span>
                          <span className="truncate">{p.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : isAlert && activeAlert ? (
                <div className="space-y-4">
                  <p className="text-[18px] font-normal leading-[1.7] text-text-muted">
                    {activeAlert.led} · {activeAlert.buzzer} · {activeAlert.vibration}
                  </p>
                  <div className="space-y-2">
                    <p className="t-label uppercase text-text-muted">Required User Actions</p>
                    <ol className="space-y-2 text-[17px] text-text list-decimal list-inside">
                      {activeAlert.actions.map((a, i) => (
                        <li key={i} className="leading-relaxed">
                          {a}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ) : isStep && activeStep ? (
                <p className="text-[18px] font-normal leading-[1.7] max-w-[60ch] text-text-muted">
                  {activeStep.instruction}
                </p>
              ) : imagePayload ? (
                <div className="space-y-3">
                  {imagePayload.description && (
                    <p className="text-[18px] font-normal leading-[1.7] max-w-[60ch] text-text-muted">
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
                    <ul className="space-y-1 text-sm text-text-muted list-disc list-inside">
                      {imagePayload.meta.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>
          </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
