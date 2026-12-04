import { ArrowUp } from 'lucide-react';
import { siteInfo } from '../../data/site';

export function Footer() {
  return (
    <footer className="no-print border-t border-border bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold text-text">{siteInfo.university}</p>
          <p className="text-xs text-text-muted">{siteInfo.address}</p>
          <p className="text-xs text-text-muted">
            {siteInfo.title} · {siteInfo.subtitle} · Group 4 – BET-NDT
          </p>
        </div>
        <a
          href="#hero"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3.5 py-2 text-xs font-semibold text-text hover:border-primary transition-colors shrink-0"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
