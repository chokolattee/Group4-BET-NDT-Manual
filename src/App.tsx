import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  BatteryCharging,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  HardDrive,
  Lightbulb,
  Printer,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Smartphone,
  XCircle,
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import * as Dialog from '@radix-ui/react-dialog';
import { ThemeProvider } from './components/theme/ThemeProvider';
import { ExplorerProvider, useExplorer } from './components/explorer/ExplorerContext';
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
import { Tilt3D } from './components/ui/Tilt3D';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useLocalStorage } from './hooks/useLocalStorage';
import { img } from './lib/asset';
import { siteInfo } from './data/site';
import { trainingData } from './data/training';
import { vestData } from './data/vest';
import { labelsData } from './data/labels';
import { componentsIntro, systemComponents, type ComponentItem } from './data/components';
import { alertLevels, alertsIntro } from './data/alertLevels';
import { ppeData } from './data/ppe';
import { dontsList, dosList } from './data/dos-donts';
import { procedureIntro, procedureSteps } from './data/procedure';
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
  const activeSection = useScrollSpy(sectionIds, 140);
  const { setActiveFigureId, setSelectedPartId, jumpToPart } = useExplorer();

  // Hero rotating alert vest
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  useEffect(() => {
    if (reduced || heroPaused) return;
    const id = window.setInterval(() => setHeroIdx((i) => (i + 1) % 3), 3500);
    return () => window.clearInterval(id);
  }, [reduced, heroPaused]);
  const heroAlert = alertLevels[reduced ? 0 : heroIdx];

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

  // Component modal
  const [modalComp, setModalComp] = useState<ComponentItem | null>(null);

  // Alert Levels selector
  const [selectedAlertIdx, setSelectedAlertIdx] = useState(0);
  const activeAlert = alertLevels[selectedAlertIdx];

  // Safety Do's/Don'ts mobile tab
  const [safetyTab, setSafetyTab] = useState<'dos' | 'donts'>('dos');

  // Procedure state
  const [stepIdx, setStepIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [viewAllSteps, setViewAllSteps] = useState(false);
  const currentStep = procedureSteps[stepIdx];

  useEffect(() => {
    setPhotoIdx(0);
  }, [stepIdx]);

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
          id="hero"
          className="relative min-h-[calc(100vh-72px)] flex flex-col items-center justify-center px-4 pt-12 pb-16 text-center overflow-hidden"
        >
          {/* Radiation pulse rings */}
          {!reduced && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {[0, 2.6, 5.2].map((delay) => (
                <motion.div
                  key={delay}
                  initial={{ scale: 0.6, opacity: 0.06 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 8, repeat: Infinity, delay, ease: 'easeOut' }}
                  className="absolute h-96 w-96 rounded-full border border-primary"
                />
              ))}
            </div>
          )}

          <div className="relative z-10 mx-auto max-w-4xl space-y-6">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              USER MANUAL &amp; PROCEDURAL GUIDE
            </p>

            <h1 className="mx-auto max-w-[16ch] text-text">
              Vest-Clipped Wearable Radiation{' '}
              <span className="font-serif italic font-normal text-primary">Safety</span> Alert
              System
              <span className="block text-primary mt-1">for Radiographic Testing</span>
            </h1>

            <p className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              BACHELOR OF ENGINEERING TECHNOLOGY MAJOR IN NONDESTRUCTIVE TESTING · COLLEGE OF
              ENGINEERING TECHNOLOGY
            </p>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
              A portable monitoring and warning device designed to detect gamma radiation during
              Radiographic Testing (RT) activities, integrated into a high-visibility reflectorized
              vest.
            </p>

            {/* 2x2 Quick-Jump Buttons */}
            <div className="mx-auto grid max-w-lg grid-cols-1 sm:grid-cols-2 gap-3 pt-10">
              <a
                href="#components"
                className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-fg hover:opacity-95 transition-opacity"
              >
                System Components →
              </a>
              <a
                href="#alerts"
                className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text hover:border-primary transition-colors"
              >
                Alert Levels
              </a>
              <a
                href="#safety"
                className="rounded-lg border border-caution/60 bg-caution/10 px-5 py-3 text-sm font-semibold text-text hover:bg-caution/20 transition-colors"
              >
                Safety (Do&apos;s &amp; Don&apos;ts)
              </a>
              <a
                href="#procedure"
                className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text hover:border-primary transition-colors"
              >
                Procedural Manual (9 Steps)
              </a>
            </div>

            {/* Hero Vest Rotation Stage */}
            <div
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="relative mx-auto mt-8 max-w-md rounded-[20px] border border-border bg-surface/80 p-5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-text">
                  ● {heroAlert.name.toUpperCase()}
                </span>
                <span className="font-mono text-xs text-text-muted">{heroAlert.doseRange}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroAlert.id}
                  src={img(heroAlert.image)}
                  alt={heroAlert.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="mx-auto h-64 w-auto object-contain"
                />
              </AnimatePresence>
            </div>

            <a
              href="#training"
              aria-label="Scroll to manual"
              className="inline-flex pt-4 text-text-muted hover:text-primary"
            >
              <ChevronDown className="h-6 w-6 animate-bounce" />
            </a>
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

            {/* 3. Electronic Device Assembly & 13-Component Bento Grid */}
            <div className="space-y-6">
              <h3>Electronic Device Assembly and Components</h3>
              <p className="text-sm sm:text-base text-text-muted max-w-[70ch]">
                {componentsIntro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {systemComponents.map((c) => {
                  const isFeature = c.number === 6 || c.number === 9;
                  return (
                    <button
                      key={c.number}
                      type="button"
                      onClick={() => setModalComp(c)}
                      className={cn(
                        'group text-left rounded-[14px] border border-border bg-surface p-5 hover:border-primary transition-all flex flex-col justify-between space-y-3',
                        isFeature && 'sm:col-span-2'
                      )}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-fg">
                          {c.number}
                        </span>
                        {c.specs && <SpecChip>{c.specs}</SpecChip>}
                      </div>
                      <Tilt3D src={img(c.image)} alt={c.name} className="h-24 w-auto" />
                      <div>
                        <h4 className="font-display font-bold text-base text-text">{c.name}</h4>
                        <p className="mt-1 text-xs text-text-muted line-clamp-2">
                          {c.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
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
                onClick={() =>
                  openImageViewer({
                    kind: 'image',
                    src: img(activeAlert.image),
                    alt: activeAlert.alt,
                    title: activeAlert.name,
                    subtitle: activeAlert.doseRange,
                    description: `${activeAlert.led} · ${activeAlert.buzzer} · ${activeAlert.vibration}`,
                    meta: activeAlert.actions,
                  })
                }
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
        <section id="procedure" className="bg-bg py-[72px] lg:py-[112px] px-4">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader
                eyebrow="Procedural Manual"
                title="Operating Procedure"
                accentWord="Procedure"
                intro={procedureIntro}
              />
              <button
                type="button"
                onClick={() => setViewAllSteps((v) => !v)}
                className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-text hover:border-primary"
              >
                {viewAllSteps ? 'Interactive Stepper' : 'View all steps'}
              </button>
            </div>

            {!viewAllSteps ? (
              <div className="space-y-6">
                <div className="flex items-center gap-2 overflow-x-auto py-1">
                  {procedureSteps.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className={cn(
                        'h-9 w-9 shrink-0 rounded-full font-mono text-xs font-bold border transition-all',
                        idx === stepIdx
                          ? 'border-primary bg-primary text-primary-fg scale-110'
                          : idx < stepIdx
                            ? 'border-primary/50 bg-primary-soft text-primary'
                            : 'border-border bg-surface text-text-muted'
                      )}
                    >
                      {s.step}
                    </button>
                  ))}
                </div>

                <div className="rounded-[20px] border border-border bg-surface p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                  <div className="space-y-3">
                    <div className="relative flex h-72 items-center justify-center rounded-[14px] border border-border bg-surface-2 p-3 overflow-hidden">
                      <img
                        src={img(currentStep.photos[photoIdx] ?? currentStep.photos[0])}
                        alt={`Step ${currentStep.step}`}
                        onClick={() =>
                          openImageViewer({
                            kind: 'image',
                            src: img(currentStep.photos[photoIdx] ?? currentStep.photos[0]),
                            alt: `Step ${currentStep.step}`,
                            title: `Step ${currentStep.step} of 9`,
                            subtitle:
                              currentStep.photos.length > 1
                                ? `Photo ${photoIdx + 1} / ${currentStep.photos.length}`
                                : 'Operating Procedure',
                            description: currentStep.instruction,
                          })
                        }
                        className="h-full w-auto object-contain cursor-zoom-in"
                      />
                      {currentStep.photos.length > 1 && (
                        <>
                          <button
                            type="button"
                            aria-label="Previous photo"
                            onClick={() =>
                              setPhotoIdx(
                                (p) => (p - 1 + currentStep.photos.length) % currentStep.photos.length
                              )
                            }
                            className="absolute left-2 rounded-full border border-border bg-surface/90 p-1.5"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next photo"
                            onClick={() =>
                              setPhotoIdx((p) => (p + 1) % currentStep.photos.length)
                            }
                            className="absolute right-2 rounded-full border border-border bg-surface/90 p-1.5"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                    {currentStep.photos.length > 1 && (
                      <div className="flex justify-center gap-1.5">
                        {currentStep.photos.map((_, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() => setPhotoIdx(pIdx)}
                            className={cn(
                              'h-2 w-2 rounded-full',
                              pIdx === photoIdx ? 'bg-primary' : 'bg-border'
                            )}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <p className="font-mono text-sm font-bold text-primary">
                      STEP {String(currentStep.step).padStart(2, '0')} / 09
                    </p>
                    <p className="text-xl font-medium text-text leading-relaxed">
                      {currentStep.instruction}
                    </p>
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        disabled={stepIdx === 0}
                        onClick={() => setStepIdx((i) => i - 1)}
                        className="rounded-lg border border-border bg-surface-2 px-4 py-2 text-sm font-medium disabled:opacity-40"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        disabled={stepIdx === procedureSteps.length - 1}
                        onClick={() => setStepIdx((i) => i + 1)}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-fg disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {procedureSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[14px] border border-border bg-surface p-5 grid grid-cols-1 md:grid-cols-[1fr_220px] gap-4 items-center"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-primary mb-1">
                        STEP {String(s.step).padStart(2, '0')}
                      </p>
                      <p className="text-base text-text">{s.instruction}</p>
                    </div>
                    <img
                      src={img(s.photos[0])}
                      alt={`Step ${s.step}`}
                      loading="lazy"
                      className="h-28 w-full rounded-lg border border-border bg-surface-2 object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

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
              accentWord="Maintenance"
              intro={maintenanceIntro}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {maintenanceGroups.map((g) => {
                const Icon = maintIconMap[g.iconName] ?? Cpu;
                const isBattery = g.id === 'battery';
                return (
                  <div
                    key={g.id}
                    className={cn(
                      'rounded-[14px] border border-border bg-surface p-5 space-y-3',
                      isBattery && 'md:col-span-2'
                    )}
                  >
                    <div className="flex items-center gap-2 font-bold text-base text-text">
                      <Icon className="h-5 w-5 text-primary" />
                      <span>
                        {g.number}. {g.title}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-text-muted list-disc list-inside">
                      {g.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[14px] border border-border bg-surface p-5 space-y-2">
              <h3 className="text-base font-bold text-text">Proper Storage</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-text-muted">
                {properStorageItems.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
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
                <div className="no-print flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-fg"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print</span>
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

      {/* Component Detail Dialog */}
      <Dialog.Root open={Boolean(modalComp)} onOpenChange={(v) => !v && setModalComp(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-border bg-surface p-6 shadow-2xl space-y-4">
            {modalComp && (
              <>
                <Dialog.Title className="font-display text-lg font-bold text-text">
                  {modalComp.number}. {modalComp.name}
                </Dialog.Title>
                <div className="flex h-40 items-center justify-center rounded-xl bg-surface-2 p-3">
                  <img
                    src={img(modalComp.image)}
                    alt={modalComp.name}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <p className="text-sm text-text-muted">{modalComp.description}</p>
                {modalComp.specs && <SpecChip>{modalComp.specs}</SpecChip>}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const fig = modalComp.figView;
                      const pid = modalComp.partId;
                      setModalComp(null);
                      setActiveFigureId(fig);
                      setSelectedPartId(pid);
                      jumpToPart(fig, pid);
                    }}
                    className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-fg"
                  >
                    Locate in exploded view
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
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
