import * as Popover from '@radix-ui/react-popover';
import { Monitor, Moon, Palette, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import type { ModePreference } from '../../types/content';
import { cn } from '../../lib/utils';

const modes: { id: ModePreference; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

export function ThemePanel() {
  const { modePreference, setModePreference } = useTheme();

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label="Theme"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text hover:border-primary hover:bg-primary-soft hover:-translate-y-[1px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <Palette className="h-4 w-4 text-primary" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          className="z-50 w-72 rounded-xl border border-border bg-surface p-4 shadow-xl"
        >
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Appearance
              </p>
              <div className="grid grid-cols-3 gap-2">
                {modes.map((m) => {
                  const Icon = m.icon;
                  const active = modePreference === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setModePreference(m.id)}
                      className={cn(
                        'flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all',
                        active
                          ? 'border-primary bg-primary-soft text-text ring-1 ring-primary'
                          : 'border-border bg-surface-2 text-text-muted hover:text-text'
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] leading-snug text-text-muted border-t border-border pt-2.5">
              Alert colors stay fixed to match the device&apos;s LED meaning.
            </p>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
