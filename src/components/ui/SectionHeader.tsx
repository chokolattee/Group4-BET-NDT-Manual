import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp } from '../../lib/motion';

export function SectionHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  intro?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div className="space-y-3 mb-8">
      <div className="flex items-center gap-3">
        <motion.span
          initial={reduced ? { width: 32 } : { width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="h-0.5 bg-primary inline-block"
        />
        <span className="t-label uppercase text-primary">{eyebrow}</span>
      </div>
      <motion.h2
        variants={reduced ? undefined : fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="t-h2 text-text"
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          variants={reduced ? undefined : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="t-body text-text-muted max-w-[72ch]"
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
