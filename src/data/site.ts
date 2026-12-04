export const siteInfo = {
  title: 'Vest-Clipped Wearable Radiation Safety Alert System for Radiographic Testing',
  shortTitle: 'Vest-Clipped Radiation Safety Alert System',
  subtitle: 'User Manual & Procedural Guide',
  groupBadge: 'GROUP 4 · BET-NDT',
  university: 'Technological University of the Philippines – Taguig',
  college: 'College of Engineering Technology',
  program: 'Bachelor of Engineering Technology major in Nondestructive Testing (BET-NDT)',
  address: 'Km. 14 East Service Road, South Luzon Expressway, Western Bicutan, Taguig, 1630 Metro Manila',
  adviser: 'Engr. Enrico M. Tungcul',
  academicYear: 'A.Y. 2025–2026',
  heroDescription:
    'A wearable gamma-radiation monitoring and alert device integrated into a high-visibility reflectorized vest for Radiographic Testing personnel.',
  members: [
    { name: 'Alvarado, Evangeline O.', initials: 'EA' },
    { name: 'Culaba, Marionlyn C.', initials: 'MC' },
    { name: 'Dionson, Agile D.', initials: 'AD' },
    { name: 'Drilon, Marie Zillah Faith A.', initials: 'MD' },
    { name: 'Tuibeo, Ma. Patricia B.', initials: 'MT' },
  ],
  standards: ['ISO 7010', 'IAEA GSG-7', 'ANSI/ISEA 107-2020'],
  disclaimer:
    'Academic prototype for research and evaluation. Not approved for independent use in industrial radiographic testing. Always follow RSO instructions and ALARA principles.',
  safetyNoticeBar:
    'Supplementary device only — does not replace an approved personal dosimeter, calibrated survey meter, or RSO supervision.',
  highlights: [
    { id: 'alerts', label: '3 Alert Levels', detail: 'Safe · Caution · Danger', icon: 'shield' },
    { id: 'oled', label: 'Real-time OLED readout', detail: 'µSv/h', icon: 'monitor' },
    { id: 'led', label: 'Rear WS2812B LED indicators', detail: 'on the vest', icon: 'lightbulb' },
    { id: 'buzzer', label: '90 dB buzzer + vibration alerts', detail: 'Audible & tactile', icon: 'volume' },
    { id: 'gm', label: 'Gamma detection', detail: 'J305 Geiger-Müller tube', icon: 'radiation' },
    { id: 'battery', label: '3.7 V · 5000 mAh Li-ion', detail: 'Type-C charging', icon: 'battery' },
    { id: 'sd', label: 'SD card data logging', detail: '16 GB storage', icon: 'harddrive' },
    { id: 'mcu', label: 'ESP32-C3', detail: 'Microcontroller', icon: 'cpu' },
  ],
};
