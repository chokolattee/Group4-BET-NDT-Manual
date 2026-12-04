export type ComponentItem = {
  number: number;
  name: string;
  description: string;
  specs: string;
  image: string;
  figView: 'fig-4a' | 'fig-4b';
  partId: string;
};

export const componentsIntro =
  'The Vest-Clipped Wearable Radiation Safety Alert System consists of electronic components designed to detect gamma radiation, display radiation readings, and provide warning signals through visual, audible, and vibration alerts.';

export const systemComponents: ComponentItem[] = [
  {
    number: 1,
    name: 'Push Button',
    description:
      'Used for user input in electronic devices such as turning systems on/off functions.',
    specs: 'Switch Push DPDT 0.1A 30V',
    image: 'components/push_button.png',
    figView: 'fig-4a',
    partId: 'comp-1',
  },
  {
    number: 2,
    name: 'OLED Display',
    description:
      'It showed real-time data, such as radiation levels and system status, for the user.',
    specs: '0.91 inch, 128x32, Blue I²C',
    image: 'components/oled_display.png',
    figView: 'fig-4a',
    partId: 'comp-2',
  },
  {
    number: 3,
    name: 'Lithium Ion Battery',
    description: "Provided a lightweight, rechargeable power source for the system's components.",
    specs: 'BMS 3.7, 5000 mAh',
    image: 'components/lithium_ion_battery.png',
    figView: 'fig-4a',
    partId: 'comp-3',
  },
  {
    number: 4,
    name: 'ESP32 C3',
    description: 'Used microcontroller with Wi-Fi, Bluetooth, and wireless projects.',
    specs: 'MCU, C3',
    image: 'components/esp_32_c3.png',
    figView: 'fig-4a',
    partId: 'comp-4',
  },
  {
    number: 5,
    name: 'Charging Module',
    description:
      "It managed the battery charging process and increases the voltage to the required levels for the system's components.",
    specs: '134N3P, 5V, 2A',
    image: 'components/charging_module.png',
    figView: 'fig-4a',
    partId: 'comp-5',
  },
  {
    number: 6,
    name: 'Module Geiger Tube',
    description:
      'Detects ionizing radiation and converts it into electrical pulses, which are processed by Geiger counter module for radiation measurement.',
    specs: 'J305 Geiger-Müller Tube',
    image: 'components/module_geiger_tube.png',
    figView: 'fig-4a',
    partId: 'comp-6',
  },
  {
    number: 7,
    name: 'Coin Vibration',
    description: 'Provides tactile alert by generating vibration for user notification.',
    specs: '',
    image: 'components/coin_vibration.png',
    figView: 'fig-4a',
    partId: 'comp-7',
  },
  {
    number: 8,
    name: 'PETG Filament',
    description:
      'A durable and heat-resistant 3D printing material used to create components for the system, offering strength and flexibility.',
    specs: 'Polyethylene Terephthalate Glycol (PETG)',
    image: 'components/petg_filament.png',
    figView: 'fig-4a',
    partId: 'comp-8',
  },
  {
    number: 9,
    name: 'Geiger Counter Module',
    description:
      'An electronic device used to detect and measure ionizing radiation such as alpha, beta, and gamma rays.',
    specs: 'J305 Geiger-Müller tube, 4.5-5.5V, 120 x 50 mm',
    image: 'components/geiger_counter_module.png',
    figView: 'fig-4a',
    partId: 'comp-9',
  },
  {
    number: 10,
    name: 'SD Card',
    description:
      'It stored recorded data such as radiation levels and system logs for future review.',
    specs: '16GB',
    image: 'components/sd_card.png',
    figView: 'fig-4a',
    partId: 'comp-10',
  },
  {
    number: 11,
    name: 'SD Card Module',
    description: 'It stored radiation data and system information for later analysis.',
    specs: '',
    image: 'components/sd_card_module.png',
    figView: 'fig-4a',
    partId: 'comp-11',
  },
  {
    number: 12,
    name: 'Piezo Active Buzzer',
    description: 'It emitted an alert sound when radiation levels exceed safe thresholds.',
    specs: '90 dB',
    image: 'components/piezo_active_buzzer.png',
    figView: 'fig-4b',
    partId: 'compb-12',
  },
  {
    number: 13,
    name: 'Plug for Vest Light',
    description:
      'A connector securely connects three components at a right angle, ensuring stable power or signal transmission while saving space in the system.',
    specs: '3-pin right-angle connector, JST-XH Shrouded',
    image: 'components/plug_for_vest_light.png',
    figView: 'fig-4b',
    partId: 'compb-13',
  },
];
