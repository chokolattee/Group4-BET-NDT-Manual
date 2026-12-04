import { motion, useReducedMotion } from 'framer-motion';

export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  intro,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  intro?: string;
}) {
  const reduced = useReducedMotion();

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) return title;
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="font-serif italic font-normal text-primary">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="space-y-3 mb-8">
      <div className="flex items-center gap-3">
        <motion.span
          initial={reduced ? { width: 32 } : { width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="h-0.5 bg-primary inline-block"
        />
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-text">{renderTitle()}</h2>
      {intro && <p className="text-base text-text-muted max-w-[70ch] leading-relaxed">{intro}</p>}
    </div>
  );
}
