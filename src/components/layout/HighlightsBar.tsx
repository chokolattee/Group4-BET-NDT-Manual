import { motion, useReducedMotion } from 'framer-motion';
import { BatteryCharging, Cpu, HardDrive, Lightbulb, Monitor, ShieldCheck, Volume2 } from 'lucide-react';
import { siteInfo } from '../../data/site';
import { RadiationTrefoil } from '../icons/RadiationTrefoil';

const iconMap: Record<string, typeof ShieldCheck> = {
  shield: ShieldCheck,
  monitor: Monitor,
  lightbulb: Lightbulb,
  volume: Volume2,
  battery: BatteryCharging,
  harddrive: HardDrive,
  cpu: Cpu,
};

export function HighlightsBar() {
  const reduced = useReducedMotion();

  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1">
      {siteInfo.highlights.map((h, i) => {
        const Icon = h.icon === 'radiation' ? RadiationTrefoil : iconMap[h.icon] ?? ShieldCheck;
        return (
          <motion.div
            key={h.id}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.06 }}
            className="snap-start shrink-0 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-sm"
          >
            <Icon className="h-4 w-4 text-primary shrink-0" />
            <div>
              <span className="font-semibold text-text">{h.label}</span>
              <span className="text-text-muted"> · {h.detail}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
