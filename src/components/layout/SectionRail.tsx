import { sectionsList } from '../../data/sections';
import { cn } from '../../lib/utils';

export function SectionRail({ activeId }: { activeId: string }) {
  return (
    <nav aria-label="Manual sections" className="space-y-0.5">
      <p className="px-2.5 pb-2 font-condensed text-xs font-bold uppercase tracking-widest text-text-muted">
        Sections (§ 01–13)
      </p>
      {sectionsList.map((s) => {
        const active = activeId === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={cn(
              'flex items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-xs font-medium transition-colors',
              active
                ? 'bg-primary-soft text-primary border-l-2 border-l-primary font-semibold'
                : 'text-text-muted hover:bg-surface-2 hover:text-text'
            )}
          >
            <span className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] opacity-75">§{s.num}</span>
              <span className="truncate">{s.title}</span>
            </span>
          </a>
        );
      })}
    </nav>
  );
}
