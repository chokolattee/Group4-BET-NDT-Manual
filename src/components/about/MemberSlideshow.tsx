import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import {
  A11y,
  Autoplay,
  FreeMode,
  Keyboard,
  Mousewheel,
  Thumbs,
} from 'swiper/modules';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { adviser, members } from '../../data/team';
import { img } from '../../lib/asset';
import { fadeUp, scaleIn } from '../../lib/motion';
import type { MediaViewerPayload } from '../viewer/MediaViewer';
import { cn } from '../../lib/utils';
import { ScrollRevealSlider } from '../scroll/ScrollRevealSlider';

export function MemberSlideshow({
  onOpenViewer,
}: {
  onOpenViewer?: (payload: MediaViewerPayload) => void;
}) {
  const reduced = useReducedMotion();
  const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [adviserImgError, setAdviserImgError] = useState(false);

  return (
    <div className="space-y-14">
      {/* Researchers Slider */}
      <div className="space-y-6 max-w-[1200px] mx-auto w-full">
        <div className="flex items-center justify-between gap-4">
          <h3 className="t-h3 text-text">Team &amp; Members</h3>
          <span className="t-num text-sm font-semibold text-text-muted">
            {String(activeIndex + 1).padStart(2, '0')} / {String(members.length).padStart(2, '0')}
          </span>
        </div>

        <ScrollRevealSlider>
          <div className="relative overflow-x-clip py-6 w-full">
          <Swiper
            modules={[Mousewheel, Keyboard, A11y, Thumbs, Autoplay]}
            onSwiper={setMainSwiper}
            effect="slide"
            speed={reduced ? 0 : 1000}
            cssMode={false}
            grabCursor
            centeredSlides
            centeredSlidesBounds={false}
            loop
            initialSlide={0}
            slidesPerView={1.2}
            spaceBetween={32}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={
              reduced
                ? false
                : {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            onSlideChange={(s) => setActiveIndex(s.realIndex)}
            className="!overflow-visible"
          >
            {members.map((m, idx) => {
              const isActive = idx === activeIndex;
              return (
                <SwiperSlide key={m.name}>
                  <div
                    onClick={() =>
                      onOpenViewer?.({
                        kind: 'image',
                        src: img(m.photo),
                        alt: m.name,
                        title: m.name,
                        subtitle: `Member ${idx + 1} · Group 4 – BET-NDT`,
                      })
                    }
                    className={cn(
                      'relative aspect-[4/5] overflow-hidden rounded-[16px] border border-border bg-surface cursor-zoom-in transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive
                        ? 'opacity-100 scale-100 brightness-100'
                        : 'opacity-55 scale-[0.9] brightness-[0.65]'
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
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Custom 44px Circular Arrows */}
          <button
            type="button"
            aria-label="Previous member"
            onClick={() => mainSwiper?.slidePrev()}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-transparent text-text hover:border-primary transition-colors duration-150"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next member"
            onClick={() => mainSwiper?.slideNext()}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-transparent text-text hover:border-primary transition-colors duration-150"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Synced Round Thumbnails */}
        <Swiper
          modules={[FreeMode, Thumbs]}
          onSwiper={setThumbsSwiper}
          freeMode={{ enabled: true, sticky: true }}
          slidesPerView="auto"
          spaceBetween={10}
          watchSlidesProgress
          centerInsufficientSlides
          className="w-fit max-w-full mx-auto"
        >
          {members.map((m, idx) => (
            <SwiperSlide key={m.name} className="!w-12">
              <button
                type="button"
                aria-label={`View ${m.name}`}
                className={cn(
                  'h-12 w-12 overflow-hidden rounded-full border-2 transition-transform duration-200',
                  idx === activeIndex
                    ? 'border-primary ring-2 ring-primary/40 scale-110'
                    : 'border-border opacity-60 hover:opacity-100'
                )}
              >
                <img
                  src={img(m.photo)}
                  alt={m.name}
                  onLoad={() => mainSwiper?.update()}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
        </ScrollRevealSlider>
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
