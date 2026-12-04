import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { navigationItems } from '../../data/navigation';

export function PrevNextNav({ currentPath }: { currentPath: string }) {
  const index = navigationItems.findIndex((n) => n.path === currentPath);
  if (index === -1) return null;

  const prev = index > 0 ? navigationItems[index - 1] : null;
  const next = index < navigationItems.length - 1 ? navigationItems[index + 1] : null;

  return (
    <div className="no-print mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border pt-6">
      {prev ? (
        <Link
          to={prev.path}
          className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-primary transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-text-muted group-hover:text-primary transition-colors shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-text-muted">Previous</p>
            <p className="font-semibold text-text truncate">{prev.label}</p>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          to={next.path}
          className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-surface p-4 text-right hover:border-primary transition-colors"
        >
          <div className="min-w-0">
            <p className="text-xs text-text-muted">Next</p>
            <p className="font-semibold text-text truncate">{next.label}</p>
          </div>
          <ArrowRight className="h-5 w-5 text-text-muted group-hover:text-primary transition-colors shrink-0" />
        </Link>
      )}
    </div>
  );
}
