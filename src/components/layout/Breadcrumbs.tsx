import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="no-print mb-4 flex items-center gap-1.5 text-xs sm:text-sm text-text-muted">
      <Link to="/" className="inline-flex items-center gap-1 hover:text-primary transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      <ChevronRight className="h-3.5 w-3.5" />
      <span className="font-medium text-text">{current}</span>
    </nav>
  );
}
