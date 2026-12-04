import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import * as Popover from '@radix-ui/react-popover';
import { ThemePanel } from '../theme/ThemePanel';
import { cn } from '../../lib/utils';

const primaryLinks = [
  { id: 'components', label: 'Components' },
  { id: 'alerts', label: 'Alert Levels' },
  { id: 'safety', label: 'Safety' },
  { id: 'procedure', label: 'Procedure' },
];

const moreLinks = [
  { id: 'troubleshooting', label: 'Troubleshooting' },
  { id: 'emergency', label: 'Emergency' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'technical', label: 'Technical' },
  { id: 'checklist', label: 'Checklist' },
];

export function Header({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const allLinks = [...primaryLinks, ...moreLinks];

  return (
    <header
      className={cn(
        'no-print sticky top-0 z-40 h-[72px] bg-bg/70 backdrop-blur-[12px] transition-colors',
        scrolled && 'border-b border-border'
      )}
    >
      <div className="mx-auto grid h-full max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-6 lg:gap-12 px-5 lg:px-8">
        {/* Left: Wordmark + Pill on one line */}
        <a href="#hero" className="flex items-center gap-2.5 whitespace-nowrap">
          <span className="font-display text-[17px] font-bold tracking-tight text-text whitespace-nowrap">
            Operational Manual
          </span>
          <span className="rounded-full bg-primary px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-primary-fg whitespace-nowrap">
            Group 4 · BET-NDT
          </span>
        </a>

        {/* Center: 5 links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center justify-center gap-9">
          {primaryLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={cn(
                'relative py-1 text-[12px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors',
                activeSection === l.id ? 'text-primary' : 'text-text-muted hover:text-text'
              )}
            >
              {l.label}
              {activeSection === l.id && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary rounded-full" />
              )}
            </a>
          ))}

          <Popover.Root>
            <Popover.Trigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap text-text-muted hover:text-text"
              >
                <span>More</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                sideOffset={8}
                className="z-50 w-48 rounded-lg border border-border bg-surface p-1.5 shadow-xl"
              >
                {moreLinks.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    className="block rounded px-3 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted hover:bg-surface-2 hover:text-text"
                  >
                    {l.label}
                  </a>
                ))}
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </nav>

        {/* Right: About Us + Icon-only Theme + Mobile Hamburger */}
        <div className="flex items-center justify-end gap-3">
          <a
            href="#about"
            className="hidden sm:inline-flex items-center text-xs font-semibold text-text-muted hover:text-primary whitespace-nowrap transition-colors"
          >
            About Us
          </a>
          <ThemePanel />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-50 bg-bg/95 backdrop-blur-md p-6 overflow-y-auto">
          <div className="space-y-2">
            {allLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg border border-border bg-surface px-4 py-3 text-sm font-semibold uppercase tracking-wider text-text hover:border-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg border border-primary bg-primary-soft px-4 py-3 text-sm font-semibold uppercase tracking-wider text-primary"
            >
              About Us →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
