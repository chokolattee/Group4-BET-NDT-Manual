import type { TechSpec } from '../types/content';

export const technicalIntro =
  'The system is a portable monitoring and warning device designed to detect gamma radiation during Radiographic Testing (RT) activities. It uses a Geiger counter with tube and an ESP32-C3 microcontroller to process radiation readings and activate visual, audible, and tactile alerts when preset radiation thresholds are reached. It is integrated into a high-visibility reflectorized vest and includes an SD card module for radiation data storage.';

export const technicalSpecs: TechSpec[] = [
  { component: 'Microcontroller', specification: 'ESP32-C3' },
  { component: 'Radiation Detector', specification: 'Geiger Counter with Tube (J305)' },
  { component: 'Battery', specification: 'Lithium-Ion, 3.7 V, 5000 mAh' },
  { component: 'Charging Module', specification: '134N3P, 5 V, 2 A' },
  { component: 'OLED Display', specification: '0.91-inch, 128 × 32, Blue, I²C' },
  { component: 'LED Indicator', specification: 'WS2812B RGB LED, 5 V' },
  { component: 'Audible Alert', specification: 'Piezo Active Buzzer (90 dB)' },
  { component: 'Tactile Alert', specification: 'Coin Vibration Motor' },
  { component: 'Data Storage', specification: 'SD Card Module with SD Card (16 GB)' },
  { component: 'Device Enclosure', specification: 'PETG 3D-Printed Material' },
  { component: 'Wearable Platform', specification: 'High-Visibility Reflectorized Vest' },
];
