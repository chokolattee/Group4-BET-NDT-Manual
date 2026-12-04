import React, { createContext, useCallback, useContext, useState } from 'react';
import { figures } from '../../data/figures';
import type { Figure, PartRegion } from '../../types/content';

type ExplorerContextValue = {
  activeFigureId: string;
  setActiveFigureId: (id: string) => void;
  selectedPartId: string | null;
  setSelectedPartId: (id: string | null) => void;
  hoveredPartId: string | null;
  setHoveredPartId: (id: string | null) => void;
  activeFigure: Figure;
  selectedPart: PartRegion | null;
  jumpToPart: (figureId: string, partId: string) => void;
  selectPrevPart: () => void;
  selectNextPart: () => void;
};

const ExplorerContext = createContext<ExplorerContextValue | null>(null);

export function ExplorerProvider({ children }: { children: React.ReactNode }) {
  const [activeFigureId, setActiveFigureIdState] = useState<string>('fig-1');
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);

  const activeFigure = figures[activeFigureId] ?? figures['fig-1'];
  const selectedPart =
    activeFigure.parts.find((p) => p.id === selectedPartId) ?? null;

  const setActiveFigureId = useCallback((id: string) => {
    setActiveFigureIdState(id);
    setSelectedPartId(null);
    setHoveredPartId(null);
  }, []);

  const jumpToPart = useCallback((figureId: string, partId: string) => {
    setActiveFigureIdState(figureId);
    setSelectedPartId(partId);
    setHoveredPartId(null);
    window.history.replaceState(null, '', `#part-${partId}`);
    const el = document.getElementById('explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const selectPrevPart = useCallback(() => {
    if (activeFigure.parts.length === 0) return;
    const idx = activeFigure.parts.findIndex((p) => p.id === selectedPartId);
    const prev = (idx - 1 + activeFigure.parts.length) % activeFigure.parts.length;
    setSelectedPartId(activeFigure.parts[prev].id);
  }, [activeFigure.parts, selectedPartId]);

  const selectNextPart = useCallback(() => {
    if (activeFigure.parts.length === 0) return;
    const idx = activeFigure.parts.findIndex((p) => p.id === selectedPartId);
    const next = (idx + 1) % activeFigure.parts.length;
    setSelectedPartId(activeFigure.parts[next].id);
  }, [activeFigure.parts, selectedPartId]);

  return (
    <ExplorerContext.Provider
      value={{
        activeFigureId,
        setActiveFigureId,
        selectedPartId,
        setSelectedPartId,
        hoveredPartId,
        setHoveredPartId,
        activeFigure,
        selectedPart,
        jumpToPart,
        selectPrevPart,
        selectNextPart,
      }}
    >
      {children}
    </ExplorerContext.Provider>
  );
}

export function useExplorer() {
  const ctx = useContext(ExplorerContext);
  if (!ctx) throw new Error('useExplorer must be used within ExplorerProvider');
  return ctx;
}
