import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { systemComponents, type ComponentItem } from '../../data/components';
import { img } from '../../lib/asset';

export function ComponentsCarousel({
  onOpen3D,
}: {
  onOpen3D: (index: number, comp: ComponentItem) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    el.scrollBy({ left: dir * (cardWidth + 24), behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    const idx = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.min(systemComponents.length - 1, Math.max(0, idx)));
  };

  const progressPct = ((activeIndex + 1) / systemComponents.length) * 100;

  return (
    <div className="space-y-4">
      {/* Top-right controls + counter */}
      <div className="flex items-center justify-between gap-4">
        <span className="t-num text-sm font-semibold text-text-muted">
          {String(activeIndex + 1).padStart(2, '0')} / {systemComponents.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous component"
            disabled={activeIndex === 0}
            onClick={() => scrollByCard(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text disabled:opacity-35 hover:border-primary transition-colors duration-150"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next component"
            disabled={activeIndex === systemComponents.length - 1}
            onClick={() => scrollByCard(1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text disabled:opacity-35 hover:border-primary transition-colors duration-150"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Horizontal snap track: 1.2 mobile, 2 tablet, 3 desktop */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        style={{ scrollBehavior: 'smooth' }}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar"
      >
        {systemComponents.map((c, idx) => {
          const cutoutSrc = img(
            c.image.replace('components/', 'components/cutout/').replace('.png', '.webp')
          );
          return (
            <div
              key={c.number}
              onClick={() => onOpen3D(idx, c)}
              className="snap-start shrink-0 w-[82vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-[14px] border border-border bg-surface p-5 flex flex-col justify-between space-y-4 hover:border-primary transition-colors duration-150 cursor-pointer"
            >
              <div className="space-y-4">
                <div className="relative aspect-[16/10] rounded-xl bg-white p-4 flex items-center justify-center overflow-hidden">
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

                <h4 className="t-h3 t-num text-text">
                  {String(c.number).padStart(2, '0')}. {c.name}
                </h4>
                <p className="t-body text-text-muted">{c.description}</p>
              </div>

              {c.specs && (
                <div className="border-t border-border pt-3 flex items-center justify-between gap-2 text-xs">
                  <span className="t-label uppercase text-text-muted">SPECIFICATIONS</span>
                  <span className="t-num font-medium text-text text-right">{c.specs}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden">
        <div className="h-full bg-primary" style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
