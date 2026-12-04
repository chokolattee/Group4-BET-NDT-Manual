import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { adviser, members } from '../../data/team';
import { img } from '../../lib/asset';
import { fadeUp, scaleIn } from '../../lib/motion';
import type { MediaViewerPayload } from '../viewer/MediaViewer';
import { cn } from '../../lib/utils';

export function MemberSlideshow({
  onOpenViewer,
}: {
  onOpenViewer?: (payload: MediaViewerPayload) => void;
}) {
  const reduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [adviserImgError, setAdviserImgError] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="space-y-14">
      {/* Researchers Slider */}
      <div className="space-y-6">
        <h3 className="t-h3 text-text">Researchers</h3>
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-4">
              {members.map((m, idx) => {
                const isCenter = idx === selectedIndex;
                return (
                  <div
                    key={m.name}
                    className="pl-4 shrink-0 basis-[75%] sm:basis-[46%] md:basis-[34%]"
                  >
                    <div
                      onClick={() =>
                        onOpenViewer?.({
                          kind: 'image',
                          src: img(m.photo),
                          alt: m.name,
                          title: m.name,
                          subtitle: 'Researcher · Group 4 – BET-NDT',
                        })
                      }
                      style={{ willChange: 'transform' }}
                      className={cn(
                        'relative aspect-[4/5] overflow-hidden rounded-[20px] border border-border bg-surface cursor-zoom-in transition-all duration-300',
                        isCenter ? 'scale-100 opacity-100' : 'scale-[0.85] opacity-40'
                      )}
                    >
                      <img
                        src={img(m.photo)}
                        alt={m.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-14">
                        <p className="text-lg font-bold text-white leading-tight">{m.name}</p>
                        <p className="mt-1 text-xs font-medium text-white/80">
                          Researcher · Group 4 – BET-NDT
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous member"
            onClick={() => emblaApi?.scrollPrev()}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-text shadow-md hover:border-primary transition-colors duration-150"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next member"
            onClick={() => emblaApi?.scrollNext()}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-text shadow-md hover:border-primary transition-colors duration-150"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Thumbnail strip */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {members.map((m, idx) => (
            <button
              key={m.name}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`View ${m.name}`}
              className={cn(
                'h-12 w-12 overflow-hidden rounded-full border-2 transition-colors duration-150',
                idx === selectedIndex
                  ? 'border-primary ring-2 ring-primary/40'
                  : 'border-border opacity-60 hover:opacity-100'
              )}
            >
              <img
                src={img(m.photo)}
                alt={m.name}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Technical Adviser — centered below Researchers */}
      <motion.div
        variants={reduced ? undefined : fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        onClick={() =>
          onOpenViewer?.({
            kind: 'image',
            src: img(adviser.photo),
            alt: adviser.name,
            title: adviser.name,
            subtitle: adviser.role,
          })
        }
        className="mx-auto max-w-[560px] rounded-[20px] border border-border bg-surface p-10 text-center space-y-5 cursor-zoom-in hover:border-primary transition-colors"
      >
        <motion.div
          variants={reduced ? undefined : scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto w-[220px] h-[275px] overflow-hidden rounded-[16px] ring-2 ring-primary bg-surface-2 flex items-center justify-center"
        >
          {!adviserImgError ? (
            <img
              src={img(adviser.photo)}
              alt={adviser.name}
              onError={() => setAdviserImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span className="text-3xl font-extrabold text-primary">{adviser.monogram}</span>
          )}
        </motion.div>

        <div className="space-y-1.5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-primary">
            TECHNICAL ADVISER
          </p>
          <p className="text-[32px] font-extrabold leading-tight text-text">{adviser.name}</p>
          <p className="text-base text-text-muted">
            Bachelor of Engineering Technology major in Nondestructive Testing · TUP-Taguig
          </p>
        </div>
      </motion.div>
    </div>
  );
}
