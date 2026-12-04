import { useEffect, useRef, useState } from 'react';

export function useHorizontalScroll(itemCount: number, gap = 24) {
  const trackRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      setCanPrev(el.scrollLeft > 1);
      setCanNext(maxScroll > 1 && el.scrollLeft < maxScroll - 1);
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);

      const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
      const idx = Math.round(el.scrollLeft / (cardWidth + gap));
      setActiveIndex(Math.min(itemCount - 1, Math.max(0, idx)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [itemCount, gap]);

  // Non-passive mouse wheel -> horizontal scroll when track can scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const goingRight = e.deltaY > 0;
      const canMove = goingRight ? el.scrollLeft < maxScroll - 1 : el.scrollLeft > 1;
      if (canMove) {
        e.preventDefault();
        el.scrollBy({ left: e.deltaY });
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Mouse drag
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let startScroll = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      isDown = true;
      didDragRef.current = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.style.scrollSnapType = 'none';
      el.style.scrollBehavior = 'auto';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) didDragRef.current = true;
      el.scrollLeft = startScroll - dx;
    };

    const onPointerUp = () => {
      if (!isDown) return;
      isDown = false;
      el.style.scrollSnapType = 'x proximity';
      el.style.scrollBehavior = 'smooth';
    };

    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: 'smooth' });
  };

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    el.scrollTo({ left: idx * (cardWidth + gap), behavior: 'smooth' });
  };

  return {
    trackRef,
    didDragRef,
    activeIndex,
    canPrev,
    canNext,
    progress,
    scrollByCard,
    scrollToIndex,
  };
}
