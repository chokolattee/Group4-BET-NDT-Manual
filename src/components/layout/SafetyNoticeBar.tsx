import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { siteInfo } from '../../data/site';

export function SafetyNoticeBar() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('safety-bar-dismissed') === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('safety-bar-dismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="no-print border-b border-caution/40 bg-caution/15 px-4 py-2 text-xs sm:text-sm text-text">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 text-caution-text dark:text-caution" />
          <span>{siteInfo.safetyNoticeBar}</span>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss safety notice"
          className="rounded p-1 text-text-muted hover:text-text shrink-0"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
