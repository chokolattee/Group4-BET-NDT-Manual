import type { MaintenanceGroup } from '../types/content';

export const maintenanceIntro =
  'Proper care and maintenance are necessary to maintain functionality, reliability, and service condition. The user must regularly inspect the wearable device, electronic components, battery connections, and vest attachment.';

export const maintenanceGroups: MaintenanceGroup[] = [
  {
    id: 'electronics',
    number: 1,
    title: 'Inspect the Electronic Components',
    iconName: 'Cpu',
    items: [
      'Regularly check the OLED display and LED indicators for proper operation.',
      'Inspect the enclosure for cracks, loose parts, or visible damage.',
      'Check battery connections and visible wiring for looseness or damage.',
      'Do not open or modify the electronic assembly without proper authorization.',
    ],
  },
  {
    id: 'battery',
    number: 2,
    title: 'Maintain the Battery and Charging System',
    iconName: 'BatteryCharging',
    items: [
      'Use the Type-C charging port.',
      'Estimated charging time: approx. 30 minutes to 1 hour with a regular charger; 15–25 minutes with a fast charger.',
      'Use a compatible charger.',
      'Disconnect the charger once charging is complete; avoid leaving the device charging unattended.',
      'Do not charge if the battery, port, or cable shows damage, unusual heating, or swelling.',
      'Allow the device to cool down if it becomes unusually warm during charging.',
    ],
  },
  {
    id: 'vest',
    number: 3,
    title: 'Care for the Vest and Device Mount',
    iconName: 'Shirt',
    items: [
      'Keep the reflectorized vest in good condition.',
      'Inspect stitching, adjustable side straps, clips, and the device mounting area for damage or looseness.',
      'Ensure the device holder remains securely attached.',
      'Avoid pulling or applying excessive force to the device mount and electrical connections.',
    ],
  },
  {
    id: 'sd-card',
    number: 4,
    title: 'Check the SD Card and Data Storage',
    iconName: 'HardDrive',
    items: [
      'Ensure the SD card is properly inserted into the module.',
      'Check that readings and system records are saved correctly.',
      'Remove the SD card only when the device is switched off.',
      'Transfer and store recorded data in a designated computer or storage location.',
    ],
  },
  {
    id: 'functional-checks',
    number: 5,
    title: 'Perform Regular Functional Checks',
    iconName: 'ClipboardCheck',
    items: [
      'Check the OLED display and normal LED status indication before operation.',
      'Report any malfunction or abnormal operation to responsible personnel.',
      'Have the device inspected and recalibrated by qualified personnel when necessary.',
    ],
  },
];

export const properStorageItems = [
  'Switch off the device after every use.',
  'Remove the vest-mounted unit when not in operation.',
  'Store the device in a clean, dry, and secure location.',
  'Protect the enclosure from excessive heat, moisture, impact, and unnecessary pressure.',
];
