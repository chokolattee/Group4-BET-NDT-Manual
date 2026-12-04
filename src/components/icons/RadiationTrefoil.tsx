export function RadiationTrefoil({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="10" />
      <path d="M50 35 L33 6 A45 45 0 0 1 67 6 Z" />
      <path d="M37 57.5 L20 87 A45 45 0 0 1 5 57.5 Z" />
      <path d="M63 57.5 L95 57.5 A45 45 0 0 1 80 87 Z" />
    </svg>
  );
}
