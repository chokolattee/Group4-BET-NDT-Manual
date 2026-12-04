import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import * as Popover from '@radix-ui/react-popover';
import { ThemePanel } from '../theme/ThemePanel';
import { cn } from '../../lib/utils';
import { ease } from '../../lib/motion';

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
  const reduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const allLinks = [...primaryLinks, ...moreLinks];

  return (
    <>
      <motion.header
      initial={reduced ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease }}
      className={cn(
        'no-print sticky top-0 z-50 h-[72px] w-full bg-bg/95 backdrop-blur-[12px] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrolled ? 'border-b border-border' : 'border-b border-transparent'
      )}
    >
      <div className="flex h-full w-full items-center justify-between px-4 lg:px-8 whitespace-nowrap">
        {/* Left: 2-line wordmark */}
        <a href="#hero" className="flex flex-col justify-center min-w-0 whitespace-nowrap">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-[15px] sm:text-[18px] font-extrabold uppercase leading-none tracking-tight text-text truncate">
              OPERATIONAL MANUAL
            </span>
            <span className="shrink-0 rounded border border-primary px-1.5 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase leading-none text-primary">
              GROUP 4
            </span>
          </div>
          <span className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase leading-none text-text-muted truncate">
            BET-NDT · TUP-TAGUIG
          </span>
        </a>

        {/* Center: Nav links (40px gap) */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center gap-8"
        >
          {primaryLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onMouseEnter={() => setHoveredNav(l.id)}
              className={cn(
                'relative px-2.5 py-1.5 text-[13px] font-semibold uppercase whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                activeSection === l.id || hoveredNav === l.id
                  ? 'text-primary'
                  : 'text-text-muted hover:text-primary'
              )}
            >
              {hoveredNav === l.id && (
                <motion.span
                  layoutId="nav-hover"
                  transition={{ duration: 0.25, ease }}
                  className="absolute inset-0 -z-10 rounded-md bg-primary-soft"
                />
              )}
              {l.label}
              {activeSection === l.id && (
                <motion.span
                  layoutId="nav-active"
                  transition={{ duration: 0.3, ease }}
                  className="absolute bottom-0 inset-x-2 h-[2px] bg-primary rounded-full"
                />
              )}
            </a>
          ))}

          <Popover.Root>
            <Popover.Trigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1 py-1 text-[13px] font-semibold uppercase whitespace-nowrap text-text-muted hover:text-text transition-colors duration-150"
              >
                <span>More</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                sideOffset={8}
                asChild
              >
                <motion.div
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.18, ease }}
                  className="z-50 w-48 origin-top rounded-lg border border-border bg-surface p-1.5 shadow-xl"
                >
                {moreLinks.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    className="block rounded px-3 py-2 text-xs font-semibold uppercase text-text-muted hover:bg-surface-2 hover:text-text transition-colors duration-150"
                  >
                    {l.label}
                  </a>
                ))}
                </motion.div>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </nav>

        {/* Right: About Us -> outlined button + Theme */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#about"
            className="hidden sm:inline-flex h-10 items-center rounded-lg border border-border bg-surface px-3.5 text-xs font-semibold text-text hover:border-primary transition-colors duration-150 whitespace-nowrap"
          >
            About Us →
          </a>
          <ThemePanel />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text hover:border-primary transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-50 bg-bg border-t border-border p-5 overflow-y-auto"
          >
            <div className="space-y-2.5 pb-8">
              {allLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-[48px] items-center rounded-lg border px-4 py-3 text-sm font-semibold uppercase transition-colors',
                    activeSection === l.id
                      ? 'border-primary bg-primary-soft text-primary'
                      : 'border-border bg-surface text-text hover:border-primary'
                  )}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center rounded-lg border border-primary bg-primary-soft px-4 py-3 text-sm font-semibold uppercase text-primary"
              >
                About Us →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
