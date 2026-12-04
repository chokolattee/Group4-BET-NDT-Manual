import type { AlertLevelId } from '../types/content';

export type AlertLevelV3 = {
  id: AlertLevelId;
  name: string;
  doseRange: string;
  led: string;
  buzzer: string;
  vibration: string;
  image: string;
  alt: string;
  actions: string[];
};

export const alertsIntro =
  'The wearable radiation alert system uses three alert levels: Safe, Warning, and Danger. Each level has a corresponding LED color to inform the user of the detected radiation level. The device also uses a buzzer and vibration motor to provide additional warnings.';

export const alertLevels: AlertLevelV3[] = [
  {
    id: 'safe',
    name: 'Safe (Green)',
    doseRange: '0 – 1.0 µSv/h',
    led: 'Green light blinks',
    buzzer: 'No sound',
    vibration: 'No vibration',
    image: 'alertLevels/vest safe( green).png',
    alt: 'Vest with rear LED strip showing the Safe (green) alert',
    actions: [
      'Continue monitoring the radiation reading displayed on the OLED screen.',
      'Make sure the device remains properly attached to the vest.',
      'Continue following the established radiation safety procedures.',
    ],
  },
  {
    id: 'caution',
    name: 'Caution (Yellow)',
    doseRange: '1.01 – 2.0 µSv/h',
    led: 'Yellow light stays ON',
    buzzer: 'Slow intermittent beeping',
    vibration: 'Shorter vibration pulses',
    image: 'alertLevels/vest caution( yellow).png',
    alt: 'Vest with rear LED strip showing the Caution (yellow) alert',
    actions: [
      'Pay attention to the activated buzzer and vibration alerts.',
      'Check the radiation reading on the OLED screen.',
      'Inform the responsible personnel or RSO when necessary.',
      "Follow the facility's radiation safety instructions.",
      'Prepare to leave the area if instructed or if radiation conditions become unsafe.',
    ],
  },
  {
    id: 'danger',
    name: 'Danger (Red)',
    doseRange: '2.01 and above',
    led: 'Red light stays ON',
    buzzer: 'Faster, repetitive beeping',
    vibration: 'Longer vibration pulses',
    image: 'alertLevels/vest danger(red).png',
    alt: 'Vest with rear LED strip showing the Danger (red) alert',
    actions: [
      'Immediately respond to the red LED, buzzer, and vibration alerts.',
      "Stop the inspection activity and follow the facility's emergency radiation safety procedures.",
      'Move away from the radiation source or controlled area when safe to do so.',
      'Notify the RSO or responsible personnel immediately.',
      'Do not return to the affected area until authorized personnel confirm that it is safe.',
    ],
  },
];
