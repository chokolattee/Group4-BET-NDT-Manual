import { motion, useReducedMotion } from 'framer-motion';

export function SectionHeading({
  id,
  overline,
  title,
  subtitle,
}: {
  id?: string;
  overline?: string;
  title: string;
  subtitle?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div id={id} className="scroll-mt-24 mb-6">
      {overline && (
        <motion.p
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="font-condensed text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-1"
        >
          {overline}
        </motion.p>
      )}
      <h2 className="text-text">{title}</h2>
      <motion.div
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="mt-2 h-1 w-14 rounded-full bg-primary"
      />
      {subtitle && <p className="mt-3 text-text-muted max-w-3xl">{subtitle}</p>}
    </div>
  );
}
