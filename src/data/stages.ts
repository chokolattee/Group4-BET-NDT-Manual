export type SignalStage = {
  stage: number;
  code: string;
  title: string;
  actionLine: string;
  description: string;
  parts: string[];
  specChips: string[];
  relatedFigureId: string;
  relatedPartId: string;
};

export const signalStages: SignalStage[] = [
  {
    stage: 1,
    code: '01',
    title: 'Detect',
    actionLine: 'Gamma photons ionize the GM tube',
    description:
      'The J305 Geiger-Müller tube detects ionizing gamma radiation and converts each event into electrical pulses.',
    parts: ['6 · Geiger-Müller Tube'],
    specChips: ['J305 GM tube'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-6',
  },
  {
    stage: 2,
    code: '02',
    title: 'Count',
    actionLine: 'Pulses are shaped and counted',
    description:
      'The Geiger counter module conditions and measures electrical pulses from the J305 GM tube.',
    parts: ['9 · Geiger Counter Module'],
    specChips: ['4.5–5.5 V', '120 × 50 mm'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-9',
  },
  {
    stage: 3,
    code: '03',
    title: 'Process',
    actionLine: 'Counts are converted to µSv/h and compared with thresholds',
    description:
      'The ESP32-C3 microcontroller processes pulse counts into dose rate (µSv/h) and evaluates Safe, Caution, and Danger thresholds.',
    parts: ['4 · ESP32-C3'],
    specChips: ['MCU', 'Wi-Fi / BLE'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-4',
  },
  {
    stage: 4,
    code: '04',
    title: 'Display',
    actionLine: 'The reading is shown in real time',
    description:
      'The 0.91-inch blue I²C OLED screen displays real-time radiation levels (µSv/h) and system status.',
    parts: ['2 · OLED Display'],
    specChips: ['0.91"', '128 × 32', 'I²C'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-2',
  },
  {
    stage: 5,
    code: '05',
    title: 'Alert',
    actionLine: 'LED, buzzer, and vibration respond by level',
    description:
      'Rear WS2812B LEDs (via the 3-pin JST-XH plug), 90 dB piezo buzzer, and coin vibration motor activate according to the alert level.',
    parts: ['13 · Plug for vest light', '12 · Piezo buzzer', '7 · Coin vibration'],
    specChips: ['90 dB', 'WS2812B 5 V'],
    relatedFigureId: 'fig-4b',
    relatedPartId: 'compb-13',
  },
  {
    stage: 6,
    code: '06',
    title: 'Log',
    actionLine: 'Readings are saved for later review',
    description:
      'The SD card module writes radiation levels and system logs onto the 16 GB SD card for post-operation review.',
    parts: ['11 · SD Card Module', '10 · SD Card'],
    specChips: ['16 GB'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-10',
  },
  {
    stage: 7,
    code: '07',
    title: 'Power & Control',
    actionLine: 'Battery, charging, and the on/off switch',
    description:
      'A 3.7 V 5000 mAh Li-ion battery with BMS and 134N3P charging module powers the system inside a PETG enclosure, controlled by the DPDT push button.',
    parts: ['3 · Li-ion battery', '5 · Charging module', '1 · Push button', '8 · PETG enclosure'],
    specChips: ['3.7 V · 5000 mAh', '5 V 2 A'],
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-3',
  },
];
