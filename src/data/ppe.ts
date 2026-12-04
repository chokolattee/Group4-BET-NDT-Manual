import type { PpeItem } from '../types/content';

export const ppeData: { intro: string; items: PpeItem[] } = {
  intro:
    'Personnel operating the Vest-Clipped Wearable Radiation Safety Alert System during Radiographic Testing (RT) activities must wear all required Personal Protective Equipment (PPE) in accordance with facility safety rules.',
  items: [
    {
      id: 'personal-survey-meter',
      name: 'Personal survey meter',
      purpose: 'Monitors the radiation dose received by the worker.',
      properUse:
        'Wear the assigned approved personal survey meter in its designated position according to facility requirements.',
    },
    {
      id: 'vest-alert-system',
      name: 'Vest-clipped Wearable Radiation Alert System',
      purpose:
        'Provides high visibility and serves as the wearing support for the radiation alert device. The device detects surrounding radiation levels and provides visual, audible, and vibration alerts.',
      properUse:
        'Wear the vest properly and securely attach the device to its designated position. Make sure the sensor is unobstructed and the LED indicators and OLED display are visible.',
    },
    {
      id: 'safety-hat',
      name: 'Safety hat',
      purpose: 'Protects the head from falling objects and other workplace hazards.',
      properUse: 'Wear the helmet properly and adjust the strap to ensure a secure fit.',
    },
    {
      id: 'safety-shoes',
      name: 'Safety shoes',
      purpose: 'Protect the feet from heavy objects, sharp materials, and other workplace hazards.',
      properUse: 'Wear appropriate industrial safety shoes before entering the inspection area.',
    },
    {
      id: 'safety-gloves',
      name: 'Safety gloves',
      purpose: 'Protect the hands when handling equipment, tools, and materials.',
      properUse: 'Wear suitable protective gloves depending on the task being performed.',
    },
    {
      id: 'safety-glasses',
      name: 'Safety glasses',
      purpose: 'Protect the eyes from dust, flying particles, and other workplace hazards.',
      properUse:
        'Wear safety glasses properly throughout activities that may expose the eyes to hazards.',
    },
  ],
};
