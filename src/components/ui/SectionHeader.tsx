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
      <div className="overflow-hidden">
        <motion.h2
          initial={reduced ? false : { y: '105%', opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="t-h2 text-text"
        >
          {title}
        </motion.h2>
      </div>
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
