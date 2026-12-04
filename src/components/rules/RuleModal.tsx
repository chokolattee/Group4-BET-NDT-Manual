import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, CheckCircle2, X, XCircle } from 'lucide-react';
import type { DoDontItem } from '../../types/content';
import { useExplorer } from '../explorer/ExplorerContext';

export function RuleModal({
  item,
  type,
  open,
  onOpenChange,
}: {
  item: DoDontItem | null;
  type: 'do' | 'dont';
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { jumpToPart } = useExplorer();

  if (!item) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[6px] border border-border bg-surface p-5 shadow-2xl space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              {type === 'do' ? (
                <CheckCircle2 className="h-5 w-5 text-safe shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 text-danger shrink-0" />
              )}
              <span className="font-condensed text-xs font-bold uppercase tracking-wider text-text-muted">
                {type === 'do' ? 'DO' : "DON'T"} #{item.number} · {item.tag}
              </span>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close modal"
                className="rounded p-1 text-text-muted hover:text-text"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="font-serif text-lg font-bold text-text">
            {item.title}
          </Dialog.Title>
          <p className="text-sm text-text-muted leading-relaxed">{item.detail}</p>

          {item.relatedFigureId && item.relatedPartId && (
            <div className="border-t border-border pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  jumpToPart(item.relatedFigureId!, item.relatedPartId!);
                }}
                className="inline-flex items-center gap-1 rounded-[6px] border border-primary bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-fg transition-colors"
              >
                <span>View related part</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
