import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { useScroll, useSpring, useTransform } from 'motion/react';
import {
  AlertTriangle,
  BatteryCharging,
  Bell,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Cpu,
  HardDrive,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Smartphone,
  XCircle,
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { ThemeProvider } from './components/theme/ThemeProvider';
import { ExplorerProvider } from './components/explorer/ExplorerContext';
import { Header } from './components/layout/Header';
import { ReflectiveDivider } from './components/layout/ReflectiveDivider';
import { Footer } from './components/layout/Footer';
import { SectionHeader } from './components/ui/SectionHeader';
import { Callout } from './components/ui/Callout';
import { Highlight } from './components/ui/Highlight';
import { SpecChip } from './components/ui/SpecChip';
import { PartExplorer } from './components/explorer/PartExplorer';
import { MemberSlideshow } from './components/about/MemberSlideshow';
import { AnimatedCheckbox } from './components/checklist/AnimatedCheckbox';
import { MediaViewer, type MediaViewerPayload } from './components/viewer/MediaViewer';
import { Component3DViewer } from './components/viewer/Component3DViewer';
import { ComponentsCarousel } from './components/components/ComponentsCarousel';
import { ProcedureSection } from './components/procedure/ProcedureSection';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useMediaQuery } from './hooks/useMediaQuery';
import { ease, fadeUp, scaleIn, stagger } from './lib/motion';
import { img } from './lib/asset';
import { siteInfo } from './data/site';
import { trainingData } from './data/training';
import { vestData } from './data/vest';
import { labelsData } from './data/labels';
import { componentsIntro } from './data/components';
import { alertLevels, alertsIntro } from './data/alertLevels';
import { ppeData } from './data/ppe';
import { dontsList, dosList } from './data/dos-donts';
import { troubleshootingIntro, troubleshootingIssues } from './data/troubleshooting';
import { emergencyData } from './data/emergency';
import { maintenanceGroups, maintenanceIntro, properStorageItems } from './data/maintenance';
import { technicalIntro, technicalSpecs } from './data/specs';
import { systemLimitations } from './data/limitations';
import { checklistGroups, checklistIntro } from './data/checklist';
import { reminders } from './data/reminders';
import { cn } from './lib/utils';

const sectionIds = [
  'hero',
  'training',
  'components',
  'alerts',
  'ppe',
  'safety',
  'procedure',
  'troubleshooting',
  'emergency',
  'maintenance',
  'technical',
  'about',
];

const maintIconMap: Record<string, typeof Cpu> = {
  Cpu,
  BatteryCharging,
  Shirt,
  HardDrive,
  ClipboardCheck,
};

function ManualPage() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const activeSection = useScrollSpy(sectionIds, 140);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroSmooth = useSpring(heroScroll, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const heroTitleY = useTransform(heroSmooth, [0, 1], [0, -30]);
  const heroTitleOpacity = useTransform(heroSmooth, [0, 1], [1, 0.4]);
  const heroVestFrontY = useTransform(heroSmooth, [0, 1], [0, -40]);
  const heroVestBackY = useTransform(heroSmooth, [0, 1], [0, -24]);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
    };
  }, [reduced]);

  // MediaViewer state
  const [viewerPayload, setViewerPayload] = useState<MediaViewerPayload | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  const openFigureViewer = (figure: Parameters<typeof PartExplorer>[0] extends never ? never : any, partId?: string | null) => {
    setViewerPayload({ kind: 'figure', figure, initialPartId: partId ?? null });
    setViewerOpen(true);
  };

  const openImageViewer = (payload: MediaViewerPayload) => {
    setViewerPayload(payload);
    setViewerOpen(true);
  };

  // Component 3D viewer state
  const [comp3DOpen, setComp3DOpen] = useState(false);
  const [comp3DIndex, setComp3DIndex] = useState(0);

  // Alert Levels selector
  const [selectedAlertIdx, setSelectedAlertIdx] = useState(0);
  const activeAlert = alertLevels[selectedAlertIdx];

  // Safety Do's/Don'ts mobile tab
  const [safetyTab, setSafetyTab] = useState<'dos' | 'donts'>('dos');

  // Checklist
  const [checkedIds, setCheckedIds] = useLocalStorage<string[]>('preuse-checklist', []);
  const toggleCheck = (id: string) =>
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded bg-primary px-4 py-2 text-primary-fg"
      >
        Skip to content
      </a>

      <Header activeSection={activeSection} />

      <main className="flex-1">
        {/* 6.1 HERO */}
        <section
          ref={heroRef}
          id="hero"
          className="relative min-h-[calc(100svh-72px)] py-12 flex items-center overflow-x-clip"
        >
          <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,5vw,88px)] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            {/* Left Column */}
            <motion.div
              variants={reduced ? undefined : stagger(0.08)}
              initial="hidden"
              animate="show"
              className="text-left"
            >
              <motion.p
                initial={reduced ? false : { opacity: 0, letterSpacing: '0.2em' }}
                animate={{ opacity: 1, letterSpacing: '0.04em' }}
                transition={{ duration: 0.5, ease }}
                className="text-[13px] font-semibold uppercase text-primary mb-4"
              >
                USER MANUAL &amp; PROCEDURAL GUIDE
              </motion.p>

              <motion.h1
                style={reduced ? undefined : { y: heroTitleY, opacity: heroTitleOpacity }}
                className="text-[clamp(2.25rem,6vw,3rem)] lg:text-[clamp(2.5rem,3.2vw+0.6rem,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.025em] max-w-[640px] text-text"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.0, delay: 0, ease }}
                  >
                    Vest-Clipped Wearable
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.0, delay: 0.15, ease }}
                  >
                    Radiation Safety Alert System
                  </motion.span>
                </span>
                <span className="block overflow-hidden text-primary">
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.0, delay: 0.3, ease }}
                  >
                    for Radiographic{' '}
                    <span className="relative inline-block">
                      Testing
                      <motion.span
                        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5, delay: 1.0, ease }}
                        className="absolute left-0 right-0 -bottom-1 h-[3px] origin-left bg-primary rounded-full"
                      />
                    </span>
                  </motion.span>
                </span>
              </motion.h1>

              <motion.div
                variants={reduced ? undefined : fadeUp}
                className="relative pl-3 mt-6 mb-4"
              >
                <motion.span
                  initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.2, ease }}
                  className="absolute left-0 top-0 bottom-0 w-[3px] origin-top bg-primary"
                />
                <p className="text-[13px] font-medium uppercase tracking-[0.04em] text-text-muted">
                  BACHELOR OF ENGINEERING TECHNOLOGY MAJOR IN NONDESTRUCTIVE TESTING
                  <br />
                  COLLEGE OF ENGINEERING TECHNOLOGY · TUP-TAGUIG
                </p>
              </motion.div>

              <motion.p
                variants={reduced ? undefined : fadeUp}
                className="text-[17px] font-normal leading-[1.6] text-text-muted max-w-[520px]"
              >
                A portable monitoring and warning device designed to detect gamma radiation during
                Radiographic Testing (RT) activities, integrated into a high-visibility reflectorized
                vest.
              </motion.p>

              {/* 2x2 Quick-Jump Buttons */}
              <motion.div
                variants={reduced ? undefined : fadeUp}
                className="grid grid-cols-1 sm:grid-cols-[245px_245px] gap-3 mt-7"
              >
                <motion.a
                  href="#components"
                  whileHover={reduced ? undefined : { y: -1 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className="group h-[44px] px-4 rounded-[10px] bg-primary text-primary-fg text-[15px] font-semibold flex items-center justify-between hover:opacity-95 transition-opacity"
                >
                  <span>System Components</span>
                  <span className="inline-block transition-transform duration-150 group-hover:translate-x-[3px]">→</span>
                </motion.a>
                <motion.a
                  href="#alerts"
                  whileHover={reduced ? undefined : { y: -1 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className="h-[44px] px-4 rounded-[10px] bg-white text-[#111614] border border-[#E4E2DA] text-[15px] font-semibold flex items-center justify-start hover:border-primary transition-colors"
                >
                  Alert Levels
                </motion.a>
                <motion.a
                  href="#safety"
                  whileHover={reduced ? undefined : { y: -1 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className="h-[44px] px-4 rounded-[10px] bg-white text-[#111614] border border-[#E4E2DA] text-[15px] font-semibold flex items-center justify-start hover:border-primary transition-colors"
                >
                  Safety (Do&apos;s &amp; Don&apos;ts)
                </motion.a>
                <motion.a
                  href="#procedure"
                  whileHover={reduced ? undefined : { y: -1 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className="h-[44px] px-4 rounded-[10px] bg-white text-[#111614] border border-[#E4E2DA] text-[15px] font-semibold flex items-center justify-start hover:border-primary transition-colors"
                >
                  Procedural Manual (9 Steps)
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Column: Vest Showcase */}
            <div className="grid grid-cols-2 gap-5 max-w-[560px] lg:max-w-[620px] mx-auto lg:mx-0 lg:justify-self-end w-full items-start cursor-default">
              <motion.div
                style={reduced || !isDesktop ? undefined : { y: heroVestFrontY }}
                variants={reduced ? undefined : scaleIn}
                initial="hidden"
                animate="show"
                transition={{ duration: 0.35, delay: 0.3, ease }}
                className="rounded-[20px] border border-[#E4E2DA] bg-white p-[14px] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]"
              >
                <div className="h-[240px] sm:h-[clamp(340px,50vh,450px)] w-full bg-white flex items-center justify-center">
                  <img
                    src={img('figures/vest-front-clean.png')}
                    alt="Vest front"
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>

              <motion.div
                style={reduced || !isDesktop ? undefined : { y: heroVestBackY }}
                variants={reduced ? undefined : scaleIn}
                initial="hidden"
                animate="show"
                transition={{ duration: 0.35, delay: 0.45, ease }}
                className="sm:mt-[58px] rounded-[20px] border border-[#E4E2DA] bg-white p-[14px] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]"
              >
                <div className="h-[240px] sm:h-[clamp(340px,50vh,450px)] w-full bg-white flex items-center justify-center">
                  <img
                    src={img('figures/vest-back-clean.png')}
                    alt="Vest back"
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.2 TRAINING AND INSTRUCTION */}
        <section id="training" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeader
              eyebrow="Training and Instruction"
              title="Before You Begin"
              accentWord="Begin"
              intro={trainingData.intro}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3 border-l-2 border-primary/40 pl-5">
                {trainingData.steps.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-[14px] border border-border bg-surface p-4 text-sm"
                  >
                    <span className="font-mono font-bold text-primary mr-2">0{i + 1}.</span>
                    {s}
                  </div>
                ))}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-text">General Safety</h3>
                <p className="text-sm text-text-muted">{trainingData.generalSafetyIntro}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {trainingData.generalSafety.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-[14px] border border-border bg-surface p-4 text-xs sm:text-sm space-y-2"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <p className="text-text leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.3 SYSTEM COMPONENTS AND CONTROLS */}
        <section id="components" className="bg-bg py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-16">
            <SectionHeader
              eyebrow="System Components and Controls"
              title="Vest, Labels & Electronic Assembly"
              accentWord="Electronic"
            />

            {/* 1. Vest Assembly */}
            <div className="space-y-4">
              <h3>Vest Assembly and Physical Features</h3>
              <p className="text-sm sm:text-base text-text-muted max-w-[70ch]">{vestData.intro}</p>
              <PartExplorer fixedFigureId="fig-1" onOpenViewer={openFigureViewer} />
            </div>

            {/* 2. Vest Safety Labels */}
            <div className="space-y-4">
              <h3>Vest Safety Labels and Identification</h3>
              <p className="text-sm sm:text-base text-text-muted max-w-[70ch]">
                {labelsData.intro}
              </p>
              <PartExplorer onOpenViewer={openFigureViewer} />
              <div className="rounded-[14px] border border-border bg-surface p-5 space-y-3">
                <h4 className="font-display font-bold text-base text-text">
                  Visibility and Proper Use of Vest Markings
                </h4>
                {labelsData.visibilityNotes.slice(0, 2).map((n, i) => (
                  <p key={i} className="text-sm text-text-muted leading-relaxed">
                    {n}
                  </p>
                ))}
                <Callout variant="note" title="Note">
                  {labelsData.visibilityNotes[2]}
                </Callout>
              </div>
            </div>

            {/* 3. Electronic Device Assembly & 13-Component Carousel */}
            <div className="space-y-6">
              <h3 className="t-h3">Electronic Device Assembly and Components</h3>
              <p className="t-body text-text-muted max-w-[72ch]">
                {componentsIntro}
              </p>

              <ComponentsCarousel
                onOpen3D={(idx) => {
                  setComp3DIndex(idx);
                  setComp3DOpen(true);
                }}
              />
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.4 ALERT LEVELS */}
        <section id="alerts" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Alert Levels and Indicator Behavior"
              title="Three-Level Alert System"
              accentWord="Alert"
              intro={alertsIntro}
            />

            {/* Level Selector */}
            <div className="grid grid-cols-3 gap-3 max-w-xl">
              {alertLevels.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedAlertIdx(idx)}
                  className={cn(
                    'rounded-lg border px-4 py-3 text-xs sm:text-sm font-semibold transition-all',
                    selectedAlertIdx === idx
                      ? lvl.id === 'safe'
                        ? 'border-safe bg-safe text-white'
                        : lvl.id === 'caution'
                          ? 'border-caution bg-caution text-[#1C1917]'
                          : 'border-danger bg-danger text-white'
                      : 'border-border bg-surface text-text-muted hover:text-text'
                  )}
                >
                  {lvl.name}
                </button>
              ))}
            </div>

            {/* Bento Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div
                onClick={() => {
                  setViewerPayload({ kind: 'alert', initialIndex: selectedAlertIdx });
                  setViewerOpen(true);
                }}
                className="lg:col-span-5 rounded-[20px] border border-border bg-surface p-6 flex items-center justify-center cursor-zoom-in hover:border-primary transition-colors"
              >
                <img
                  src={img(activeAlert.image)}
                  alt={activeAlert.alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-72 w-auto object-contain"
                />
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[14px] border border-border bg-surface p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Dose Rate
                  </p>
                  <p className="font-mono text-2xl font-bold text-text">{activeAlert.doseRange}</p>
                  <div className="space-y-2 text-sm border-t border-border pt-3">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-primary" />
                      <span>{activeAlert.led}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-primary" />
                      <span>{activeAlert.buzzer}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-primary" />
                      <span>{activeAlert.vibration}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-[14px] border border-border bg-surface p-5 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Required User Actions
                  </p>
                  <ol className="space-y-1.5 text-sm text-text list-decimal list-inside">
                    {activeAlert.actions.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <Callout variant="reminder" title={reminders.alerts.title}>
              {reminders.alerts.text}
            </Callout>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.5 REQUIRED PPE */}
        <section id="ppe" className="bg-bg py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Required Personal Protective Equipment"
              title="Personal Protective Equipment"
              accentWord="Protective"
            />
            <PartExplorer fixedFigureId="fig-5" onOpenViewer={openFigureViewer} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ppeData.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[14px] border border-border bg-surface p-5 space-y-2"
                >
                  <h3 className="text-base font-bold text-text">{item.name}</h3>
                  <p className="text-xs text-text-muted">
                    <strong className="text-text">Purpose and Function:</strong> {item.purpose}
                  </p>
                  <p className="text-xs text-text-muted">
                    <strong className="text-text">Proper Use:</strong> {item.properUse}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.6 SAFETY DO'S & DON'TS */}
        <section id="safety" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Safety During Operation"
              title="Do's & Don'ts"
              accentWord="Don'ts"
              intro="The following actions must be observed when operating the device."
            />

            <div className="flex md:hidden rounded-lg border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setSafetyTab('dos')}
                className={cn(
                  'flex-1 rounded py-2 text-xs font-semibold',
                  safetyTab === 'dos' ? 'bg-safe text-white' : 'text-text-muted'
                )}
              >
                Do&apos;s (10)
              </button>
              <button
                type="button"
                onClick={() => setSafetyTab('donts')}
                className={cn(
                  'flex-1 rounded py-2 text-xs font-semibold',
                  safetyTab === 'donts' ? 'bg-danger text-white' : 'text-text-muted'
                )}
              >
                Don&apos;ts (10)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={cn('space-y-2', safetyTab !== 'dos' && 'hidden md:block')}>
                <div className="flex items-center gap-2 rounded-lg bg-safe/15 border border-safe/30 px-4 py-2.5 text-sm font-bold text-safe">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Safety During Operation — Do&apos;s</span>
                </div>
                <Accordion.Root type="multiple" className="space-y-2">
                  {dosList.map((d) => (
                    <Accordion.Item
                      key={d.number}
                      value={`do-${d.number}`}
                      className="rounded-lg border border-border bg-surface"
                    >
                      <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-text">
                        <span>
                          {d.number}. {d.title}
                        </span>
                        <ChevronDown className="h-4 w-4 text-text-muted" />
                      </Accordion.Trigger>
                      <Accordion.Content className="border-t border-border px-4 py-3 text-xs sm:text-sm text-text-muted">
                        {d.detail}
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </div>

              <div className={cn('space-y-2', safetyTab !== 'donts' && 'hidden md:block')}>
                <div className="flex items-center gap-2 rounded-lg bg-danger/15 border border-danger/30 px-4 py-2.5 text-sm font-bold text-danger">
                  <XCircle className="h-4 w-4" />
                  <span>Strict Safety Prohibitions — Don&apos;ts</span>
                </div>
                <Accordion.Root type="multiple" className="space-y-2">
                  {dontsList.map((d) => (
                    <Accordion.Item
                      key={d.number}
                      value={`dont-${d.number}`}
                      className="rounded-lg border border-border bg-surface"
                    >
                      <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-text">
                        <span>
                          {d.number}. {d.title}
                        </span>
                        <ChevronDown className="h-4 w-4 text-text-muted" />
                      </Accordion.Trigger>
                      <Accordion.Content className="border-t border-border px-4 py-3 text-xs sm:text-sm text-text-muted">
                        {d.detail}
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </div>
            </div>

            <Callout variant="reminder" title={reminders.safety.title}>
              {reminders.safety.text}
            </Callout>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.7 PROCEDURAL MANUAL */}
        <ProcedureSection
          onOpenStepViewer={(sIdx, pIdx) => {
            setViewerPayload({
              kind: 'step',
              initialStepIndex: sIdx,
              initialPhotoIndex: pIdx,
            });
            setViewerOpen(true);
          }}
        />

        <ReflectiveDivider />

        {/* 6.8 BASIC TROUBLESHOOTING */}
        <section id="troubleshooting" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Basic Troubleshooting"
              title="Basic Troubleshooting"
              accentWord="Troubleshooting"
            />
            <p className="text-base text-text-muted max-w-[70ch]">
              {troubleshootingIntro.replace(
                'Users must not attempt to open or repair the prototype.',
                ''
              )}
              <Highlight>Users must not attempt to open or repair the prototype.</Highlight>
            </p>

            <Accordion.Root type="multiple" className="space-y-2.5">
              {troubleshootingIssues.map((issue) => (
                <Accordion.Item
                  key={issue.id}
                  value={issue.id}
                  className="rounded-[14px] border border-border bg-surface overflow-hidden"
                >
                  <Accordion.Trigger className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-sm text-text">
                    <span>{issue.problem}</span>
                    <ChevronDown className="h-4 w-4 text-text-muted" />
                  </Accordion.Trigger>
                  <Accordion.Content className="border-t border-border bg-surface-2/40 p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase text-text-muted mb-1">
                        Possible Cause to Check
                      </p>
                      <p className="text-text">{issue.cause}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-text-muted mb-1">
                        Recommended Action
                      </p>
                      <p className="text-text font-medium">{issue.action}</p>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.9 EMERGENCY PROCEDURE */}
        <section id="emergency" className="bg-bg py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Emergency Procedure"
              title="Emergency Procedure"
              accentWord="Emergency"
              intro={emergencyData.intro}
            />

            <div className="rounded-[14px] border border-danger/40 border-l-4 border-l-danger bg-danger/10 p-5 space-y-2">
              <div className="flex items-center gap-2 text-danger font-bold">
                <AlertTriangle className="h-5 w-5" />
                <span>{emergencyData.radiationEmergencyTitle}</span>
              </div>
              <p className="text-sm text-text leading-relaxed">
                {emergencyData.radiationEmergencyText}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyData.situations.map((s) => (
                <div
                  key={s.id}
                  className="rounded-[14px] border border-border bg-surface p-5 space-y-2"
                >
                  <p className="font-semibold text-sm text-danger">{s.situation}</p>
                  <p className="text-sm text-text-muted">{s.response}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.10 CARE AND MAINTENANCE */}
        <section id="maintenance" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <SectionHeader
              eyebrow="Care and Maintenance"
              title="Care & Maintenance"
              intro={maintenanceIntro}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {maintenanceGroups.map((g) => {
                const Icon = maintIconMap[g.iconName] ?? Cpu;
                return (
                  <div
                    key={g.id}
                    className="h-full rounded-[14px] border border-border bg-surface p-7 flex flex-col space-y-4"
                  >
                    <div className="flex items-center gap-2.5 font-semibold text-base text-text whitespace-nowrap">
                      <Icon className="h-5 w-5 text-primary shrink-0" />
                      <span className="t-num truncate">
                        {g.number}. {g.title}
                      </span>
                    </div>
                    <ul
                      style={{ textAlign: 'justify', hyphens: 'auto' }}
                      className="space-y-2.5 text-sm text-text-muted list-disc list-outside ml-4"
                    >
                      {g.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <div className="h-full rounded-[14px] border border-border bg-surface p-7 flex flex-col space-y-4">
                <div className="flex items-center gap-2.5 font-semibold text-base text-text whitespace-nowrap">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <span>Proper Storage</span>
                </div>
                <ul
                  style={{ textAlign: 'justify', hyphens: 'auto' }}
                  className="space-y-2.5 text-sm text-text-muted list-disc list-outside ml-4"
                >
                  {properStorageItems.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Callout variant="reminder" title={reminders.maintenance.title}>
              {reminders.maintenance.text}
            </Callout>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.11 TECHNICAL INFORMATION + PRE-USE CHECKLIST */}
        <section id="technical" className="bg-bg py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-12">
            <SectionHeader
              eyebrow="Technical Information and Limitations"
              title="Technical Specifications"
              accentWord="Specifications"
              intro={technicalIntro}
            />

            <div className="overflow-x-auto rounded-[14px] border border-border bg-surface">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-2">
                    <th className="px-4 py-3 text-xs font-semibold uppercase text-text-muted">
                      Component
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase text-text-muted">
                      Description / Specification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {technicalSpecs.map((r) => (
                    <tr key={r.component} className="hover:bg-surface-2/60">
                      <td className="px-4 py-3 font-semibold text-text">{r.component}</td>
                      <td className="px-4 py-3 font-mono text-xs text-text">
                        {r.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemLimitations.map((lim) => (
                <div
                  key={lim.number}
                  className="rounded-[14px] border border-border bg-surface p-5 space-y-1.5"
                >
                  <p className="font-bold text-sm text-text">
                    {lim.number}. {lim.title}
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted">{lim.detail}</p>
                </div>
              ))}
            </div>

            <Callout variant="reminder" title={reminders.technical.title}>
              {reminders.technical.text}
            </Callout>

            {/* Pre-Use Checklist */}
            <div id="checklist" className="scroll-mt-24 space-y-6 pt-6 border-t border-border">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-text">Pre-Use Checklist</h3>
                  <p className="text-sm text-text-muted mt-1">{checklistIntro}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {checklistGroups.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-[14px] border border-border bg-surface p-4 space-y-2.5"
                  >
                    <p className="font-bold text-sm text-text">{g.title}</p>
                    {g.items.map((item) => (
                      <AnimatedCheckbox
                        key={item.id}
                        id={item.id}
                        checked={checkedIds.includes(item.id)}
                        onChange={() => toggleCheck(item.id)}
                        label={item.text}
                      />
                    ))}
                  </div>
                ))}
              </div>

              <Callout variant="danger" title={reminders.checklist.title}>
                {reminders.checklist.text}
              </Callout>
            </div>
          </div>
        </section>

        <ReflectiveDivider />

        {/* 6.12 ABOUT US */}
        <section id="about" className="bg-surface-2 py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <SectionHeader
              eyebrow="ABOUT US"
              title="The Team Behind the Project"
              accentWord="Team"
              intro={`${siteInfo.program} · ${siteInfo.college} · ${siteInfo.university}`}
            />
            <MemberSlideshow onOpenViewer={openImageViewer} />
          </div>
        </section>
      </main>

      <Footer />

      <MediaViewer payload={viewerPayload} open={viewerOpen} onOpenChange={setViewerOpen} />

      <Component3DViewer
        initialIndex={comp3DIndex}
        open={comp3DOpen}
        onOpenChange={setComp3DOpen}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ExplorerProvider>
          <ManualPage />
        </ExplorerProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
