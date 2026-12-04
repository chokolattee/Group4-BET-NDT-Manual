import { NavLink } from 'react-router-dom';
import { ClipboardCheck, Cpu, Home, ListOrdered, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

const bottomItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/system', label: 'Components', icon: Cpu },
  { to: '/procedure', label: 'Procedure', icon: ListOrdered },
  { to: '/safety', label: 'Safety', icon: ShieldCheck },
  { to: '/checklist', label: 'Checklist', icon: ClipboardCheck },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="no-print bottom-nav fixed bottom-0 inset-x-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md sm:hidden"
    >
      <div className="grid grid-cols-5">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-text-muted'
                )
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
