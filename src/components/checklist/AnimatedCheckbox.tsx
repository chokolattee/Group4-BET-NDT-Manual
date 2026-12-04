import { cn } from '../../lib/utils';

export function AnimatedCheckbox({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  id: string;
}) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors duration-150',
        checked ? 'border-safe/50 bg-safe/10' : 'border-border bg-surface hover:bg-surface-2'
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150',
          checked ? 'border-safe bg-safe text-white' : 'border-border bg-surface-2'
        )}
      >
        {checked && (
          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={cn('text-sm leading-relaxed', checked ? 'text-text font-medium' : 'text-text')}>
        {label}
      </span>
    </label>
  );
}
