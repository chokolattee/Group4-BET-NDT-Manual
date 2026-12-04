import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { adviser, members } from '../../data/team';
import { img } from '../../lib/asset';
import { cn } from '../../lib/utils';

import type { MediaViewerPayload } from '../viewer/MediaViewer';

export function MemberSlideshow({
  onOpenViewer,
}: {
  onOpenViewer?: (payload: MediaViewerPayload) => void;
}) {
  const reduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [adviserImgError, setAdviserImgError] = useState(false);

  const plugins = reduced
    ? []
    : [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center', skipSnaps: false },
    plugins
  );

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
    <div className="space-y-10">
      {/* Carousel */}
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
                    className={cn(
                      'relative aspect-[4/5] overflow-hidden rounded-[20px] border border-border bg-surface transition-all duration-500 cursor-zoom-in',
                      isCenter
                        ? 'scale-100 opacity-100 shadow-xl'
                        : 'scale-90 opacity-50 blur-[1px]'
                    )}
                  >
                    <motion.img
                      src={img(m.photo)}
                      alt={m.name}
                      loading="lazy"
                      animate={
                        reduced
                          ? { scale: 1 }
                          : isCenter
                            ? { scale: 1 }
                            : { scale: 1.06 }
                      }
                      transition={{ duration: 1.2 }}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-14">
                      <p className="font-display text-lg font-bold text-white leading-tight">
                        {m.name}
                      </p>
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

        {/* Arrows */}
        <button
          type="button"
          aria-label="Previous member"
          onClick={() => emblaApi?.scrollPrev()}
          className="absolute left-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-text shadow-md hover:border-primary"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next member"
          onClick={() => emblaApi?.scrollNext()}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-text shadow-md hover:border-primary"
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
              'h-12 w-12 overflow-hidden rounded-full border-2 transition-all',
              idx === selectedIndex
                ? 'border-primary scale-110 ring-2 ring-primary/40'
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

      {/* Technical Adviser Card */}
      <div
        onClick={() =>
          onOpenViewer?.({
            kind: 'image',
            src: img(adviser.photo),
            alt: adviser.name,
            title: adviser.name,
            subtitle: adviser.role,
          })
        }
        className="mx-auto max-w-xl rounded-[20px] border border-primary/40 bg-surface p-6 shadow-lg flex items-center gap-5 cursor-zoom-in hover:border-primary transition-colors"
      >
        <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-full p-[3px] bg-gradient-to-tr from-primary via-hivis to-primary">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-surface font-display text-lg font-extrabold text-primary">
            {!adviserImgError ? (
              <img
                src={img(adviser.photo)}
                alt={adviser.name}
                onError={() => setAdviserImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              adviser.monogram
            )}
          </div>
        </div>
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {adviser.role}
          </p>
          <p className="font-display text-xl font-bold text-text mt-0.5">{adviser.name}</p>
        </div>
      </div>
    </div>
  );
}
