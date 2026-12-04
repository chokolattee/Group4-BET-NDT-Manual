import { NavLink } from 'react-router-dom';
import {
  BellRing,
  BookOpen,
  ClipboardCheck,
  Cpu,
  FileSpreadsheet,
  Home,
  LifeBuoy,
  ListOrdered,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import { cn } from '../../lib/utils';

const iconMap: Record<string, typeof Home> = {
  Home,
  BookOpen,
  Cpu,
  BellRing,
  ShieldCheck,
  ListOrdered,
  LifeBuoy,
  Wrench,
  FileSpreadsheet,
  ClipboardCheck,
};

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Manual sections" className="space-y-1">
      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
        Manual Contents
      </p>
      {navigationItems.map((item) => {
        const Icon = iconMap[item.iconName] ?? BookOpen;
        return (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={onNavigate}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-soft text-primary border-l-2 border-l-primary'
                  : 'text-text-muted hover:bg-surface-2 hover:text-text'
              )
            }
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="font-mono text-[10px] opacity-70 shrink-0">{item.manualPages}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
