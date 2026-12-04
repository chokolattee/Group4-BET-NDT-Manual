import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import {
  A11y,
  EffectCreative,
  FreeMode,
  Keyboard,
  Mousewheel,
  Navigation,
  Scrollbar,
  Thumbs,
} from 'swiper/modules';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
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
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(initialIndex);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    setIndex(initialIndex);
    if (mainSwiper && !mainSwiper.destroyed) {
      mainSwiper.slideTo(initialIndex, 0);
    }
  }, [initialIndex, open, mainSwiper]);

  const comp = systemComponents[index];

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
              Component {String(index + 1).padStart(2, '0')} / {systemComponents.length}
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

          {/* 3D Creative Swiper */}
          <div className="my-auto py-4 w-full max-w-5xl mx-auto space-y-6">
            <Swiper
              modules={[
                Navigation,
                Scrollbar,
                Mousewheel,
                Keyboard,
                A11y,
                Thumbs,
                EffectCreative,
              ]}
              onSwiper={setMainSwiper}
              initialSlide={initialIndex}
              effect={reduced ? 'slide' : 'creative'}
              speed={reduced ? 0 : 600}
              grabCursor
              centeredSlides
              slidesPerView={1.15}
              breakpoints={{
                640: { slidesPerView: 1.4 },
              }}
              creativeEffect={{
                prev: { translate: ['-75%', 0, -200], rotate: [0, 25, 0], opacity: 0.4 },
                next: { translate: ['75%', 0, -200], rotate: [0, -25, 0], opacity: 0.4 },
              }}
              keyboard={{ enabled: true }}
              mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
              navigation
              scrollbar={{ draggable: true, hide: false }}
              thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
              onSlideChange={(s) => setIndex(s.activeIndex)}
              className="pb-4"
            >
              {systemComponents.map((c, idx) => (
                <SwiperSlide key={c.number}>
                  <div className="mx-auto max-w-[560px] h-[280px] sm:h-[380px] rounded-[14px] border border-border bg-white p-6 flex items-center justify-center">
                    <img
                      src={getSrc(idx)}
                      onError={(e) => {
                        e.currentTarget.src = img(c.image);
                        e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                      }}
                      alt={c.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Crossfading description below */}
            <AnimatePresence mode="wait">
              <motion.div
                key={comp.number}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className="mx-auto max-w-[640px] text-center space-y-2"
              >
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
              </motion.div>
            </AnimatePresence>
          </div>

          {/* FreeMode Thumbnail Row */}
          <div className="w-full max-w-3xl mx-auto">
            <Swiper
              modules={[FreeMode, Thumbs]}
              onSwiper={setThumbsSwiper}
              freeMode={{ enabled: true, sticky: true }}
              slidesPerView="auto"
              spaceBetween={8}
              watchSlidesProgress
            >
              {systemComponents.map((c, idx) => (
                <SwiperSlide key={c.number} className="!w-12">
                  <button
                    type="button"
                    aria-label={c.name}
                    className={cn(
                      'h-12 w-12 rounded-lg border bg-white p-1.5 transition-transform duration-200',
                      idx === index
                        ? 'border-primary ring-2 ring-primary scale-[1.08]'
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
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
