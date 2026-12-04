import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bell, Smartphone, Volume2, VolumeX } from 'lucide-react';
import type { AlertLevelId } from '../../types/content';
import { cn } from '../../lib/utils';
import { DoseGauge } from './DoseGauge';

function getLevel(dose: number): AlertLevelId {
  if (dose <= 1.0) return 'safe';
  if (dose <= 2.0) return 'caution';
  return 'danger';
}

export function AlertSimulator() {
  const reduced = useReducedMotion();
  const [dose, setDose] = useState(0.42);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [vibrateEnabled, setVibrateEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const level = getLevel(dose);

  // Optional Web Audio beep (muted by default)
  useEffect(() => {
    if (!soundEnabled || level === 'safe') return;

    const intervalMs = level === 'caution' ? 1200 : 450;
    const freq = level === 'caution' ? 1800 : 2600;

    const playBeep = () => {
      try {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContext();
        }
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } catch {
        // ignore audio errors
      }
    };

    playBeep();
    const id = window.setInterval(playBeep, intervalMs);
    return () => window.clearInterval(id);
  }, [soundEnabled, level]);

  // Optional mobile vibration (opt-in only)
  useEffect(() => {
    if (!vibrateEnabled || level === 'safe' || !('vibrate' in navigator)) return;
    const pattern = level === 'caution' ? [120, 800] : [300, 200];
    const id = window.setInterval(() => {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore
      }
    }, 1000);
    return () => {
      window.clearInterval(id);
      try {
        navigator.vibrate(0);
      } catch {
        // ignore
      }
    };
  }, [vibrateEnabled, level]);

  const statusLabel =
    level === 'safe' ? 'SAFE' : level === 'caution' ? 'CAUTION' : 'DANGER';

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-text">Interactive Alert Simulator</h3>
          <p className="text-xs sm:text-sm text-text-muted">
            Adjust the simulated dose rate (µSv/h) or select a level to preview OLED, LED, buzzer, and vibration behavior.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-pressed={soundEnabled}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
              soundEnabled
                ? 'border-primary bg-primary-soft text-primary'
                : 'border-border bg-surface-2 text-text-muted'
            )}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Enable Sound'}</span>
          </button>
          <button
            type="button"
            onClick={() => setVibrateEnabled((v) => !v)}
            aria-pressed={vibrateEnabled}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
              vibrateEnabled
                ? 'border-primary bg-primary-soft text-primary'
                : 'border-border bg-surface-2 text-text-muted'
            )}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>{vibrateEnabled ? 'Vibrate On' : 'Opt-in Vibrate'}</span>
          </button>
        </div>
      </div>

      {/* Controls + Gauge */}
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 items-center">
        <div className="rounded-[6px] border border-border bg-surface-2 p-3 flex justify-center">
          <DoseGauge dose={dose} />
        </div>
        <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="dose-slider" className="text-sm font-medium text-text">
            Simulated Dose Rate:{' '}
            <span className="font-mono font-bold text-primary">{dose.toFixed(2)} µSv/h</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDose(0.42)}
              className="rounded-lg border border-safe/40 bg-safe/10 px-3 py-1 text-xs font-semibold text-safe hover:bg-safe/20"
            >
              Safe (0.42)
            </button>
            <button
              type="button"
              onClick={() => setDose(1.45)}
              className="rounded-lg border border-caution/50 bg-caution/15 px-3 py-1 text-xs font-semibold text-caution-text dark:text-caution hover:bg-caution/25"
            >
              Caution (1.45)
            </button>
            <button
              type="button"
              onClick={() => setDose(2.55)}
              className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-1 text-xs font-semibold text-danger hover:bg-danger/20"
            >
              Danger (2.55)
            </button>
          </div>
        </div>
        <input
          id="dose-slider"
          type="range"
          min={0}
          max={3.0}
          step={0.05}
          value={dose}
          onChange={(e) => setDose(parseFloat(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        </div>
      </div>

      {/* Indicators Grid */}
      <div aria-live="polite" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. OLED Screen */}
        <div className="rounded-xl border border-border bg-[#070B12] p-4 text-[#38BDF8] font-mono shadow-inner">
          <div className="flex items-center justify-between text-[10px] opacity-75 mb-1">
            <span>0.91&quot; OLED · I²C</span>
            <span>BAT 92%</span>
          </div>
          <div className="text-xl font-bold tracking-tight">{dose.toFixed(2)} µSv/h</div>
          <div className="mt-1 text-xs font-semibold tracking-wider">STATUS: {statusLabel}</div>
        </div>

        {/* 2. Rear WS2812B LED Strip */}
        <div className="rounded-xl border border-border bg-surface-2 p-4 flex flex-col justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Rear WS2812B LEDs
          </p>
          <div className="my-2 flex items-center justify-center gap-2.5">
            {[0, 1, 2, 3, 4].map((idx) => (
              <motion.span
                key={idx}
                animate={
                  reduced
                    ? { opacity: 1 }
                    : level === 'safe'
                      ? { opacity: [1, 0.25, 1] }
                      : { opacity: 1 }
                }
                transition={
                  level === 'safe' ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : undefined
                }
                className={cn(
                  'h-4 w-4 rounded-full shadow-md',
                  level === 'safe' && 'bg-safe shadow-safe/50',
                  level === 'caution' && 'bg-caution shadow-caution/50',
                  level === 'danger' && 'bg-danger shadow-danger/60'
                )}
              />
            ))}
          </div>
          <p className="text-xs text-text text-center font-medium">
            {level === 'safe'
              ? 'Green light blinks'
              : level === 'caution'
                ? 'Yellow light stays ON'
                : 'Red light stays ON'}
          </p>
        </div>

        {/* 3. Piezo Buzzer */}
        <div className="rounded-xl border border-border bg-surface-2 p-4 flex flex-col justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Piezo Buzzer (90 dB)
          </p>
          <div className="my-2 flex items-center justify-center">
            <motion.div
              animate={
                reduced || level === 'safe'
                  ? { scale: 1 }
                  : level === 'caution'
                    ? { scale: [1, 1.15, 1] }
                    : { scale: [1, 1.25, 1] }
              }
              transition={{
                duration: level === 'danger' ? 0.35 : 0.9,
                repeat: level === 'safe' ? 0 : Infinity,
              }}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full',
                level === 'safe' && 'bg-border/40 text-text-muted',
                level === 'caution' && 'bg-caution/20 text-caution-text dark:text-caution',
                level === 'danger' && 'bg-danger/20 text-danger'
              )}
            >
              <Bell className="h-5 w-5" />
            </motion.div>
          </div>
          <p className="text-xs text-text text-center font-medium">
            {level === 'safe'
              ? 'No sound'
              : level === 'caution'
                ? 'Slow intermittent beeping'
                : 'Faster, repetitive beeping'}
          </p>
        </div>

        {/* 4. Coin Vibration Motor */}
        <div className="rounded-xl border border-border bg-surface-2 p-4 flex flex-col justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Vibration Motor
          </p>
          <div className="my-2 flex items-center justify-center">
            <motion.div
              animate={
                reduced || level === 'safe'
                  ? { x: 0 }
                  : level === 'caution'
                    ? { x: [0, -3, 3, -3, 0] }
                    : { x: [0, -5, 5, -5, 5, 0] }
              }
              transition={{
                duration: level === 'danger' ? 0.3 : 0.6,
                repeat: level === 'safe' ? 0 : Infinity,
                repeatDelay: level === 'caution' ? 0.7 : 0.15,
              }}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full',
                level === 'safe' && 'bg-border/40 text-text-muted',
                level === 'caution' && 'bg-caution/20 text-caution-text dark:text-caution',
                level === 'danger' && 'bg-danger/20 text-danger'
              )}
            >
              <Smartphone className="h-5 w-5" />
            </motion.div>
          </div>
          <p className="text-xs text-text text-center font-medium">
            {level === 'safe'
              ? 'No vibration'
              : level === 'caution'
                ? 'Shorter vibration pulses'
                : 'Longer vibration pulses'}
          </p>
        </div>
      </div>
    </div>
  );
}
