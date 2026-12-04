import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { figures } from '../../data/figures';
import { useExplorer } from './ExplorerContext';
import type { Figure } from '../../types/content';
import { cn } from '../../lib/utils';

const figureOrder = ['fig-1', 'fig-2', 'fig-3', 'fig-4a', 'fig-4b', 'fig-5'];

export function PartExplorer({
  fixedFigureId,
  onOpenViewer,
}: {
  fixedFigureId?: string;
  onOpenViewer?: (figure: Figure, partId?: string | null) => void;
}) {
  const {
    activeFigureId,
    setActiveFigureId,
    selectedPartId,
    setSelectedPartId,
    hoveredPartId,
    setHoveredPartId,
    activeFigure,
  } = useExplorer();

  const figure = fixedFigureId ? figures[fixedFigureId] : activeFigure;
  const [labelMode, setLabelMode] = useState<'off' | 'numbers' | 'names'>('off');

  const isEditParts =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('edit') === 'parts';

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isEditParts) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
      const y = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));
      console.log(`[RegionEditor ${figure.id}] x: ${x}, y: ${y}`);
      return;
    }
    onOpenViewer?.(figure, null);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-2.5">
        {!fixedFigureId ? (
          <div className="flex flex-wrap gap-1">
            {figureOrder.map((fid) => {
              const f = figures[fid];
              const active = activeFigureId === fid;
              return (
                <button
                  key={fid}
                  type="button"
                  onClick={() => setActiveFigureId(fid)}
                  className={cn(
                    'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                    active
                      ? 'bg-primary text-primary-fg'
                      : 'bg-surface-2 text-text-muted hover:text-text'
                  )}
                >
                  {f.shortTitle}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-xs font-semibold text-text px-2">{figure.title}</span>
        )}

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-border bg-surface-2 p-0.5 text-xs">
            {(['off', 'numbers', 'names'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLabelMode(m)}
                className={cn(
                  'rounded px-2 py-1 capitalize font-medium',
                  labelMode === m ? 'bg-primary text-primary-fg' : 'text-text-muted'
                )}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenViewer?.(figure, selectedPartId)}
            aria-label="Fullscreen view"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-text hover:border-primary"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      {/* Figure + Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start rounded-[20px] border border-border bg-surface p-4">
        <div className="lg:col-span-7 flex justify-center">
          <div
            onClick={handleImageClick}
            style={{ aspectRatio: `${figure.width} / ${figure.height}` }}
            className={cn(
              'relative w-full overflow-hidden rounded-xl bg-surface-2 select-none',
              isEditParts ? 'cursor-crosshair' : 'cursor-zoom-in'
            )}
          >
            <img
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full block"
            />

            {/* SVG Region Outline (transparent fill, 2px accent stroke) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full pointer-events-none"
            >
              {figure.parts.map((p) => {
                const isSelected = p.id === selectedPartId;
                const isHovered = p.id === hoveredPartId;
                if (!p.box || (!isSelected && !isHovered)) return null;
                return p.shape === 'ellipse' ? (
                  <ellipse
                    key={p.id}
                    cx={p.box.x + p.box.w / 2}
                    cy={p.box.y + p.box.h / 2}
                    rx={p.box.w / 2}
                    ry={p.box.h / 2}
                    fill="transparent"
                    stroke="var(--primary)"
                    strokeWidth={isSelected ? '0.6' : '0.4'}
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
                    strokeWidth={isSelected ? '0.6' : '0.4'}
                  />
                );
              })}
            </svg>

            {/* 14px Dot Markers + 28px Pulse Ring + 36px Hit Area */}
            {figure.parts.map((p) => {
              const isSelected = p.id === selectedPartId;
              const isHovered = p.id === hoveredPartId;
              return (
                <div
                  key={p.id}
                  style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    aria-label={`Part ${p.number}: ${p.name}`}
                    onMouseEnter={() => setHoveredPartId(p.id)}
                    onMouseLeave={() => setHoveredPartId(null)}
                    onFocus={() => setHoveredPartId(p.id)}
                    onBlur={() => setHoveredPartId(null)}
                    onClick={() => {
                      setSelectedPartId(p.id);
                      onOpenViewer?.(figure, p.id);
                    }}
                    className="relative flex h-9 w-9 items-center justify-center"
                  >
                    <span className="pointer-events-none absolute h-7 w-7 rounded-full bg-primary/20" />
                    <span
                      className={cn(
                        'relative flex items-center justify-center rounded-full border-2 border-white shadow transition-transform',
                        labelMode === 'numbers' ? 'h-5 w-5 font-mono text-[10px] font-bold text-white' : 'h-3.5 w-3.5',
                        isSelected ? 'bg-hivis text-[#14532D] scale-125' : 'bg-primary hover:scale-125'
                      )}
                    >
                      {labelMode === 'numbers' ? p.number : ''}
                    </span>
                  </button>

                  {(isHovered || labelMode === 'names') && (
                    <div className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 z-30 whitespace-nowrap rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text shadow-lg">
                      <span className="font-mono text-primary mr-1">
                        {String(p.number).padStart(2, '0')} ·
                      </span>
                      {p.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Synced Legend (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-border bg-surface-2/50 p-3">
          <p className="px-2 pb-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
            Parts ({figure.parts.length})
          </p>
          <ul className="space-y-1 max-h-80 overflow-y-auto">
            {figure.parts.map((p) => {
              const isSelected = p.id === selectedPartId;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredPartId(p.id)}
                    onMouseLeave={() => setHoveredPartId(null)}
                    onClick={() => {
                      setSelectedPartId(p.id);
                      onOpenViewer?.(figure, p.id);
                    }}
                    className={cn(
                      'w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors',
                      isSelected
                        ? 'bg-primary-soft text-primary font-semibold'
                        : 'text-text hover:bg-surface'
                    )}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface border border-border font-mono text-[11px]">
                      {p.number}
                    </span>
                    <span className="truncate">{p.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
