export function ReflectiveDivider({ progress }: { progress?: number }) {
  return (
    <div className="relative h-[3px] w-full overflow-hidden bg-border/60">
      <div
        className="reflective-strip relative h-full bg-primary transition-[width] duration-150"
        style={{ width: progress !== undefined ? `${progress}%` : '100%' }}
      />
    </div>
  );
}
