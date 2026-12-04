import type { NavItem } from '../types/content';

export type SectionMeta = {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  manualPages: string;
};

export const sectionsList: SectionMeta[] = [
  { id: 'overview', num: '01', title: 'Overview', shortTitle: 'Overview', manualPages: 'pp. 1–2' },
  { id: 'training', num: '02', title: 'Before You Begin', shortTitle: 'Training', manualPages: 'p. 3' },
  { id: 'explorer', num: '03', title: 'Part Explorer', shortTitle: 'Parts', manualPages: 'pp. 4–13' },
  { id: 'how', num: '04', title: 'How It Works', shortTitle: 'Signal', manualPages: 'pp. 11–13' },
  { id: 'alerts', num: '05', title: 'Alert Levels', shortTitle: 'Alerts', manualPages: 'pp. 14–15' },
  { id: 'ppe', num: '06', title: 'Required PPE', shortTitle: 'PPE', manualPages: 'pp. 16–17' },
  { id: 'rules', num: '07', title: "Do's & Don'ts", shortTitle: 'Rules', manualPages: 'pp. 17–19' },
  { id: 'procedure', num: '08', title: 'Operating Procedure', shortTitle: 'Steps', manualPages: 'pp. 20–22' },
  { id: 'troubleshooting', num: '09', title: 'Troubleshooting', shortTitle: 'Support', manualPages: 'p. 23' },
  { id: 'emergency', num: '10', title: 'Emergency Procedure', shortTitle: 'Emergency', manualPages: 'p. 24' },
  { id: 'maintenance', num: '11', title: 'Care & Maintenance', shortTitle: 'Care', manualPages: 'pp. 25–26' },
  { id: 'technical', num: '12', title: 'Technical Data', shortTitle: 'Specs', manualPages: 'pp. 27–29' },
  { id: 'checklist', num: '13', title: 'Pre-Use Checklist', shortTitle: 'Check', manualPages: 'pp. 29–30' },
];
