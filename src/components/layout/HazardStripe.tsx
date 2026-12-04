export function HazardStripe() {
  return (
    <div
      aria-hidden="true"
      className="no-print h-2 w-full"
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, var(--primary), var(--primary) 10px, var(--text) 10px, var(--text) 20px)',
        opacity: 0.85,
      }}
    />
  );
}
