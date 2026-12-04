import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useExplorer } from '../explorer/ExplorerContext';
import { SpecChip } from '../ui/SpecChip';

export function ContextDock() {
  const {
    activeFigure,
    selectedPart,
    setSelectedPartId,
    selectPrevPart,
    selectNextPart,
  } = useExplorer();

  return (
    <div className="rounded-[6px] border border-border bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="font-condensed text-xs font-bold uppercase tracking-widest text-primary">
          Part Inspector
        </p>
        {selectedPart && (
          <button
            type="button"
            aria-label="Clear selected part"
            onClick={() => setSelectedPartId(null)}
            className="rounded p-1 text-text-muted hover:text-text"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {selectedPart ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-fg">
              {selectedPart.number}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous part"
                onClick={selectPrevPart}
                className="rounded border border-border bg-surface-2 p-1 hover:border-primary"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next part"
                onClick={selectNextPart}
                className="rounded border border-border bg-surface-2 p-1 hover:border-primary"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <h4 className="font-serif text-base font-bold text-text">{selectedPart.name}</h4>
          <p className="text-xs text-text-muted leading-relaxed">{selectedPart.description}</p>

          {selectedPart.specs && selectedPart.specs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedPart.specs.map((s) => (
                <SpecChip key={s}>{s}</SpecChip>
              ))}
            </div>
          )}

          <p className="border-t border-border pt-2 font-condensed text-[11px] uppercase tracking-wider text-text-muted">
            {activeFigure.title}
          </p>
        </div>
      ) : (
        <p className="text-xs text-text-muted leading-relaxed">
          Hover any part in the Part Explorer to preview its name, or click to inspect its full description and specifications here.
        </p>
      )}
    </div>
  );
}
