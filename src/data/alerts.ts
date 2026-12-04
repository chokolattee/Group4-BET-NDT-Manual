import type { AlertLevel } from '../types/content';

export const alertsIntro =
  'The wearable radiation alert system uses three alert levels: Safe, Caution (Warning), and Danger. Each level has a corresponding LED color. The device also uses a buzzer and vibration motor to provide additional warnings.';

export const alertLevels: AlertLevel[] = [
  {
    id: 'safe',
    name: 'Safe (Green)',
    doseRange: '0 – 1.0 µSv/h',
    led: 'Green light blinks',
    buzzer: 'No sound',
    vibration: 'No vibration',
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
    doseRange: '≥ 2.01 µSv/h',
    led: 'Red light stays ON',
    buzzer: 'Faster, repetitive beeping',
    vibration: 'Longer vibration pulses',
    actions: [
      'Immediately respond to the red LED, buzzer, and vibration alerts.',
      "Stop the inspection activity and follow the facility's emergency radiation safety procedures.",
      'Move away from the radiation source or controlled area when safe to do so.',
      'Notify the RSO or responsible personnel immediately.',
      'Do not return to the affected area until authorized personnel confirm that it is safe.',
    ],
  },
];
