import type { DoDontItem } from '../types/content';

export const dosList: DoDontItem[] = [
  {
    number: 1,
    tag: 'INSPECTION',
    title: 'Inspect the device before use.',
    detail:
      'Check the enclosure, radiation sensor, wires, and other components. Make sure there are no visible damages or loose connections.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-8',
  },
  {
    number: 2,
    tag: 'POWER CHECK',
    title: 'Check the battery condition.',
    detail:
      'Ensure that the battery is sufficiently charged before starting the inspection to prevent unexpected shutdown during operation.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-3',
  },
  {
    number: 3,
    tag: 'START-UP',
    title: 'Turn ON the device.',
    detail:
      'Switch ON the device and check if the OLED display and LED indicators are functioning properly.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-1',
  },
  {
    number: 4,
    tag: 'SECURE MOUNT',
    title: 'Wear the vest properly.',
    detail:
      'Wear the safety vest and securely attach the wearable radiation alert system to its designated position.',
    relatedFigureId: 'fig-1',
    relatedPartId: 'vest-6',
  },
  {
    number: 5,
    tag: 'SENSOR CLEARANCE',
    title: 'Keep the sensor unobstructed.',
    detail:
      'Make sure the radiation sensor is not covered or blocked by clothing or other objects.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-6',
  },
  {
    number: 6,
    tag: 'MONITORING',
    title: 'Monitor radiation readings.',
    detail: 'Observe the radiation readings displayed on the OLED screen during operation.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-2',
  },
  {
    number: 7,
    tag: 'ALERT AWARENESS',
    title: 'Observe alert indicators.',
    detail: 'Pay attention to the LED indicators, buzzer, and vibration alerts.',
    relatedFigureId: 'fig-1',
    relatedPartId: 'vest-7',
  },
  {
    number: 8,
    tag: 'RSO PROCEDURE',
    title: 'Follow safety procedures.',
    detail:
      'Follow the radiation safety procedures and instructions provided by the Radiation Safety Officer (RSO).',
    relatedFigureId: 'fig-2',
    relatedPartId: 'front-2',
  },
  {
    number: 9,
    tag: 'DATA LOGGING',
    title: 'Check the SD card.',
    detail:
      'Ensure that the SD card is properly installed and the data logging system is working.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-10',
  },
  {
    number: 10,
    tag: 'PROPER STORAGE',
    title: 'Store the device properly.',
    detail: 'Turn OFF the device after use and store it in a clean and dry location.',
    relatedFigureId: 'fig-1',
    relatedPartId: 'vest-6',
  },
];

export const dontsList: DoDontItem[] = [
  {
    number: 1,
    tag: 'DAMAGED DEVICE',
    title: 'Do not use a damaged device.',
    detail: 'Do not operate the device if it has visible damage or malfunctioning components.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-8',
  },
  {
    number: 2,
    tag: 'LOW BATTERY',
    title: 'Do not ignore battery condition.',
    detail: 'Do not operate the device with insufficient battery power.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-3',
  },
  {
    number: 3,
    tag: 'SENSOR BLOCKED',
    title: 'Do not block the sensor.',
    detail: 'Do not cover or block the radiation sensor while the device is operating.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-6',
  },
  {
    number: 4,
    tag: 'UNSECURED',
    title: 'Do not leave the device unsecured.',
    detail: 'Do not use the device if it is not properly attached to the safety vest.',
    relatedFigureId: 'fig-1',
    relatedPartId: 'vest-6',
  },
  {
    number: 5,
    tag: 'WATER HAZARD',
    title: 'Do not expose to water.',
    detail: 'Do not expose the device to water or excessive moisture.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-8',
  },
  {
    number: 6,
    tag: 'IGNORED ALERT',
    title: 'Do not ignore alert signals.',
    detail: 'Do not ignore the warning and danger indicators, buzzer, or vibration alerts.',
    relatedFigureId: 'fig-4b',
    relatedPartId: 'compb-12',
  },
  {
    number: 7,
    tag: 'UNAUTHORIZED CHANGE',
    title: 'Do not modify alert settings.',
    detail: 'Do not change the programmed radiation alert thresholds without authorization.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-4',
  },
  {
    number: 8,
    tag: 'NOT A DOSIMETER',
    title: 'Do not replace required monitoring equipment.',
    detail:
      'Do not use the wearable device as a replacement for an approved personal dosimeter or radiation survey meter.',
    relatedFigureId: 'fig-5',
    relatedPartId: 'ppe-survey',
  },
  {
    number: 9,
    tag: 'RESTRICTED AREA',
    title: 'Do not enter restricted areas.',
    detail: 'Do not enter restricted radiographic testing areas without proper authorization.',
    relatedFigureId: 'fig-3',
    relatedPartId: 'back-2',
  },
  {
    number: 10,
    tag: 'LIVE DATA / LIVE REPAIR',
    title: 'Do not interrupt data recording or repair while ON.',
    detail:
      'Do not remove the SD card while data is being recorded or attempt to repair the device while it is turned ON.',
    relatedFigureId: 'fig-4a',
    relatedPartId: 'comp-10',
  },
];
