export type AccentTheme = 'green' | 'yellow' | 'red';
export type ModePreference = 'light' | 'dark' | 'system';
export type ResolvedMode = 'light' | 'dark';

export type NavItem = {
  id: string;
  path: string;
  label: string;
  shortLabel?: string;
  description: string;
  manualPages: string;
  iconName: string;
};

export type PartRegion = {
  id: string;
  number: number;
  name: string;
  description: string;
  specs?: string[];
  shape: 'rect' | 'ellipse' | 'polygon';
  box?: { x: number; y: number; w: number; h: number };
  points?: [number, number][];
  pin: { x: number; y: number };
  labelSide?: 'left' | 'right' | 'top' | 'bottom';
};

export type Figure = {
  id: string;
  shortTitle: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  parts: PartRegion[];
};

export type ComponentCategory =
  | 'Power'
  | 'Sensing'
  | 'Control'
  | 'Alerts'
  | 'Data'
  | 'Enclosure';

export type SystemComponent = {
  number: number;
  name: string;
  description: string;
  specs: string;
  category: ComponentCategory;
  figView: 'A' | 'B';
};

export type AlertLevelId = 'safe' | 'caution' | 'danger';

export type AlertLevel = {
  id: AlertLevelId;
  name: string;
  doseRange: string;
  led: string;
  buzzer: string;
  vibration: string;
  actions: string[];
};

export type PpeItem = {
  id: string;
  name: string;
  purpose: string;
  properUse: string;
};

export type DoDontItem = {
  number: number;
  tag: string;
  title: string;
  detail: string;
  relatedFigureId?: string;
  relatedPartId?: string;
};

export type ProcedurePhase = 'Assembly' | 'Start-up' | 'Operation' | 'Shutdown' | 'Storage';

export type ProcedureStep = {
  step: number;
  phase: ProcedurePhase;
  actionLine: string;
  instruction: string;
  verification: string;
  photos: string[];
  focusLabel: string;
  focusPoint: { x: number; y: number };
  relatedFigureId?: string;
  relatedPartId?: string;
};

export type TroubleshootingSeverity = 'Check' | 'Stop & Report' | 'Critical';

export type TroubleshootingIssue = {
  id: string;
  problem: string;
  cause: string;
  action: string;
  severity: TroubleshootingSeverity;
};

export type EmergencySituation = {
  id: string;
  situation: string;
  response: string;
};

export type MaintenanceGroup = {
  id: string;
  number: number;
  title: string;
  iconName: string;
  items: string[];
};

export type TechSpec = {
  component: string;
  specification: string;
};

export type LimitationItem = {
  number: number;
  title: string;
  detail: string;
};

export type ChecklistItem = {
  id: string;
  text: string;
};

export type ChecklistGroupData = {
  id: 'A' | 'B' | 'C';
  title: string;
  items: ChecklistItem[];
};
