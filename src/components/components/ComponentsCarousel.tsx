import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { A11y, Keyboard, Mousewheel, Navigation, Scrollbar } from 'swiper/modules';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { systemComponents, type ComponentItem } from '../../data/components';
import { img } from '../../lib/asset';
import { cn } from '../../lib/utils';
import { ScrollRevealSlider } from '../scroll/ScrollRevealSlider';

export function ComponentsCarousel({
  onOpen3D,
}: {
  onOpen3D: (index: number, comp: ComponentItem) => void;
}) {
  const reduced = useReducedMotion();
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (!swiper) return;
    const onResize = () => {
      swiper.update();
      swiper.scrollbar?.updateSize();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [swiper]);

  return (
    <ScrollRevealSlider>
      <div className="space-y-4">
      {/* Header row: counter left, custom 44px circular arrows right */}
      <div className="flex items-center justify-between gap-4">
        <span className="t-num text-sm font-semibold text-text-muted">
          {String(activeIndex + 1).padStart(2, '0')} / {systemComponents.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous component"
            disabled={isBeginning}
            onClick={() => swiper?.slidePrev()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text disabled:opacity-35 hover:border-primary transition-colors duration-150"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next component"
            disabled={isEnd}
            onClick={() => swiper?.slideNext()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text disabled:opacity-35 hover:border-primary transition-colors duration-150"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Scrollbar, Mousewheel, Keyboard, A11y]}
        onBeforeInit={(s) => {
          if (typeof s.params.scrollbar === 'object' && s.params.scrollbar) {
            s.params.scrollbar.el = scrollbarRef.current;
          }
        }}
        onSwiper={(s) => {
          setSwiper(s);
          setIsBeginning(s.isBeginning);
          setIsEnd(s.isEnd);
          s.scrollbar?.init();
          s.scrollbar?.updateSize();
        }}
        effect="slide"
        speed={reduced ? 0 : 900}
        cssMode={false}
        allowTouchMove
        simulateTouch
        grabCursor
        slidesPerView={1.2}
        spaceBetween={24}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        keyboard={{ enabled: true }}
        mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
        scrollbar={{
          el: scrollbarRef.current,
          draggable: true,
          dragSize: 'auto',
          snapOnRelease: true,
          hide: false,
        }}
        onSlideChange={(s) => {
          setActiveIndex(s.activeIndex);
          setIsBeginning(s.isBeginning);
          setIsEnd(s.isEnd);
        }}
        className="pt-3 pb-2"
      >
        {systemComponents.map((c, idx) => {
          const isActive = idx === activeIndex;
          const cutoutSrc = img(
            c.image.replace('components/', 'components/cutout/').replace('.png', '.webp')
          );
          return (
            <SwiperSlide key={c.number} className="!h-auto">
              <div
                onClick={() => onOpen3D(idx, c)}
                className={cn(
                  'h-full rounded-[14px] border bg-surface p-5 flex flex-col justify-between space-y-4 transition-all duration-150 cursor-pointer opacity-100',
                  isActive
                    ? 'border-primary -translate-y-1.5'
                    : 'border-border hover:-translate-y-1 hover:border-primary'
                )}
              >
                <div className="space-y-4">
                  <div className="relative h-[200px] rounded-xl bg-white p-4 flex items-center justify-center">
                    <img
                      src={cutoutSrc}
                      onError={(e) => {
                        e.currentTarget.src = img(c.image);
                        e.currentTarget.className = 'h-full w-full object-contain mix-blend-multiply';
                      }}
                      alt={c.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                    <span className="t-label t-num absolute top-2.5 left-2.5 rounded bg-black/75 px-2 py-0.5 text-white uppercase">
                      COMPONENT {String(c.number).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="t-h3 t-num text-text">
                      {String(c.number).padStart(2, '0')}. {c.name}
                    </h4>
                    <p className="t-body text-text-muted">{c.description}</p>
                  </div>
                </div>

                {c.specs && (
                  <div className="mt-auto border-t border-border pt-3 flex items-center justify-between gap-2 text-xs">
                    <span className="t-label uppercase text-text-muted">SPECIFICATIONS</span>
                    <span className="t-num font-medium text-text text-right">{c.specs}</span>
                  </div>
                )}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div ref={scrollbarRef} className="swiper-scrollbar comp-scrollbar" />
    </div>
    </ScrollRevealSlider>
  );
}
