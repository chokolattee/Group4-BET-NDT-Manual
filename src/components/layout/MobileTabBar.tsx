import { ClipboardCheck, Cpu, ListOrdered, ShieldCheck, Zap } from 'lucide-react';

const tabs = [
  { href: '#explorer', label: 'Explore', icon: Cpu },
  { href: '#how', label: 'How', icon: Zap },
  { href: '#rules', label: 'Safety', icon: ShieldCheck },
  { href: '#procedure', label: 'Steps', icon: ListOrdered },
  { href: '#checklist', label: 'Check', icon: ClipboardCheck },
];

export function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile quick sections"
      className="no-print fixed bottom-0 inset-x-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <a
              key={t.href}
              href={t.href}
              className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium text-text-muted hover:text-primary"
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
