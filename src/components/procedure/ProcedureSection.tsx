import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCircle2, Play, X } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectCards, Keyboard, Mousewheel } from 'swiper/modules';
import { procedureIntro, procedureSteps } from '../../data/procedure';
import { img } from '../../lib/asset';
import { slideX, scaleIn } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';
import { cn } from '../../lib/utils';

export function ProcedureSection({
  onOpenStepViewer,
}: {
  onOpenStepViewer: (stepIndex: number, photoIndex: number) => void;
}) {
  const reduced = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [guidedOpen, setGuidedOpen] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);

  const currentStep = procedureSteps[stepIdx];

  useEffect(() => {
    setPhotoIdx(0);
  }, [stepIdx]);

  const goTo = (next: number) => {
    if (next < 0 || next >= procedureSteps.length) return;
    setDir(next > stepIdx ? 1 : -1);
    setStepIdx(next);
  };

  const toggleDone = (stepNum: number) => {
    setCompleted((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const progressPct = ((stepIdx + 1) / procedureSteps.length) * 100;

  return (
    <section
      id="procedure"
      className="bg-surface-2 border-t-[3px] border-t-primary py-[80px] lg:py-[120px] px-4"
    >
      <div className="mx-auto max-w-[1200px] space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <SectionHeader
              eyebrow="Procedural Manual"
              title="Operating Procedure"
              intro={procedureIntro}
            />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="t-num rounded-full border border-primary/40 bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
              9 Steps
            </span>
            <button
              type="button"
              onClick={() => {
                setShowCompletion(false);
                setGuidedOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-fg hover:opacity-95"
            >
              <Play className="h-4 w-4" />
              <span>Start guided mode</span>
            </button>
          </div>
        </div>

        {/* 9-Node Step Rail */}
        <div className="relative flex items-center justify-between gap-2 py-2">
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-0.5 bg-border" />
          <motion.div
            className="absolute left-4 top-1/2 -translate-y-1/2 h-0.5 bg-primary"
            animate={{ width: `calc(${(stepIdx / (procedureSteps.length - 1)) * 100}% - 16px)` }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          />
          {procedureSteps.map((s, idx) => {
            const isCurrent = idx === stepIdx;
            const isDone = completed.includes(s.step);
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Step ${s.step}`}
                className={cn(
                  't-num relative z-10 flex items-center justify-center rounded-full font-bold border transition-all',
                  isCurrent
                    ? 'h-10 w-10 border-primary bg-primary text-primary-fg ring-4 ring-primary/25 text-sm'
                    : isDone
                      ? 'h-8 w-8 border-primary bg-primary text-primary-fg text-xs'
                      : 'h-8 w-8 border-border bg-surface text-text-muted text-xs hover:border-primary'
                )}
              >
                {isDone && !isCurrent ? <Check className="h-4 w-4" /> : s.step}
              </button>
            );
          })}
        </div>

        {/* Step Stage (55 / 45) */}
        <div className="rounded-[20px] border border-border bg-surface overflow-hidden">
          <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-8 items-center">
            {/* Photo */}
            <div className="space-y-3">
              <div className="relative min-h-[300px] sm:min-h-[380px] rounded-[14px] border border-border bg-surface-2 p-4 flex items-center justify-center overflow-hidden">
                {currentStep.photos.length > 1 ? (
                  <Swiper
                    key={currentStep.step}
                    modules={[EffectCards, Keyboard, Mousewheel, A11y]}
                    effect={reduced ? 'slide' : 'cards'}
                    cardsEffect={{
                      perSlideOffset: 8,
                      perSlideRotate: 2,
                      slideShadows: false,
                    }}
                    grabCursor
                    keyboard={{ enabled: true }}
                    mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
                    onSlideChange={(s) => setPhotoIdx(s.activeIndex)}
                    className="w-full max-w-[380px]"
                  >
                    {currentStep.photos.map((photo, idx) => (
                      <SwiperSlide key={photo}>
                        <div className="rounded-xl border border-border bg-surface p-2 flex items-center justify-center h-[320px]">
                          <img
                            src={img(photo)}
                            alt={`Step ${currentStep.step} photo ${idx + 1}`}
                            onClick={() => onOpenStepViewer(stepIdx, idx)}
                            className="max-h-[300px] w-full object-contain cursor-zoom-in"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentStep.step}
                      src={img(currentStep.photos[0])}
                      alt={`Step ${currentStep.step}`}
                      variants={reduced ? undefined : slideX(dir)}
                      initial={reduced ? { opacity: 0 } : 'enter'}
                      animate={reduced ? { opacity: 1 } : 'center'}
                      exit={reduced ? { opacity: 0 } : 'exit'}
                      onClick={() => onOpenStepViewer(stepIdx, 0)}
                      className="max-h-[360px] w-full max-w-[460px] object-contain cursor-zoom-in"
                    />
                  </AnimatePresence>
                )}
              </div>

              {currentStep.photos.length > 1 && (
                <div className="flex justify-center gap-2">
                  {currentStep.photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      className={cn(
                        'h-2.5 w-2.5 rounded-full',
                        idx === photoIdx ? 'bg-primary' : 'bg-border'
                      )}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Text & Controls */}
            <div className="relative space-y-6">
              <span
                aria-hidden="true"
                className="t-num pointer-events-none select-none block text-[72px] font-extrabold leading-none text-primary/15"
              >
                {String(currentStep.step).padStart(2, '0')}
              </span>

              <div className="-mt-6 space-y-3">
                <p className="t-num text-[14px] font-semibold text-primary">
                  Step {String(currentStep.step).padStart(2, '0')} of 09
                </p>
                <p className="text-[24px] font-semibold leading-[1.4] text-text">
                  {currentStep.instruction}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => toggleDone(currentStep.step)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium',
                    completed.includes(currentStep.step)
                      ? 'border-safe bg-safe/15 text-safe'
                      : 'border-border bg-surface-2 text-text hover:border-primary'
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {completed.includes(currentStep.step) ? 'Step done' : 'Mark step as done'}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={stepIdx === 0}
                    onClick={() => goTo(stepIdx - 1)}
                    className="rounded-lg border border-border bg-surface-2 px-4 py-2 text-sm font-medium disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx === procedureSteps.length - 1}
                    onClick={() => goTo(stepIdx + 1)}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-fg disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="h-1.5 w-full bg-surface-2">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Guided Mode */}
      <Dialog.Root open={guidedOpen} onOpenChange={setGuidedOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 overflow-y-auto">
            <Dialog.Title className="sr-only">Guided Operating Procedure</Dialog.Title>

            <div className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4">
              <span className="t-num text-sm font-semibold text-primary">
                Step {String(currentStep.step).padStart(2, '0')} of 09
              </span>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Exit guided mode"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-text"
                >
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            <div className="mx-auto w-full max-w-5xl my-auto py-8">
              {showCompletion ? (
                <motion.div
                  variants={reduced ? undefined : scaleIn}
                  initial="hidden"
                  animate="show"
                  className="mx-auto max-w-lg rounded-[20px] border border-safe/40 bg-surface p-10 text-center space-y-5"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-safe/15 text-safe">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="t-h2 text-text">All 9 steps reviewed</h3>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCompletion(false);
                        goTo(0);
                      }}
                      className="rounded-lg border border-border bg-surface-2 px-5 py-2.5 text-sm font-semibold text-text"
                    >
                      Restart
                    </button>
                    <a
                      href="#checklist"
                      onClick={() => setGuidedOpen(false)}
                      className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg"
                    >
                      Go to Pre-Use Checklist
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="rounded-[14px] border border-border bg-surface p-4 flex items-center justify-center min-h-[320px]">
                    <img
                      src={img(currentStep.photos[photoIdx] ?? currentStep.photos[0])}
                      alt={`Step ${currentStep.step}`}
                      className="max-h-[360px] w-auto object-contain"
                    />
                  </div>
                  <div className="space-y-6">
                    <p className="text-[28px] font-semibold leading-snug text-text">
                      {currentStep.instruction}
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={stepIdx === 0}
                        onClick={() => goTo(stepIdx - 1)}
                        className="rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold disabled:opacity-40"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (stepIdx === procedureSteps.length - 1) {
                            setShowCompletion(true);
                          } else {
                            goTo(stepIdx + 1);
                          }
                        }}
                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg"
                      >
                        {stepIdx === procedureSteps.length - 1 ? 'Finish' : 'Next'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mx-auto w-full max-w-5xl h-1.5 rounded-full bg-surface-2 overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
