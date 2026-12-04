import type { ChecklistGroupData } from '../types/content';

export const checklistIntro =
  'Before operating the system, the user must perform the following inspection to ensure the device is properly assembled, securely attached, and ready for operation.';

export const checklistGroups: ChecklistGroupData[] = [
  {
    id: 'A',
    title: 'A. Physical Inspection',
    items: [
      {
        id: 'a-1',
        text: 'Check the reflectorized vest for visible damage or defective straps.',
      },
      {
        id: 'a-2',
        text: 'Ensure that the device mount and vest attachment are securely fastened.',
      },
      {
        id: 'a-3',
        text: 'Inspect the device enclosure for cracks, loose parts, or visible damage.',
      },
    ],
  },
  {
    id: 'B',
    title: 'B. Device Start-Up',
    items: [
      {
        id: 'b-1',
        text: 'Press the push button to activate the device.',
      },
      {
        id: 'b-2',
        text: 'Check whether the OLED display turns on and displays the system status.',
      },
      {
        id: 'b-3',
        text: 'Verify that the green LED displays its slow-moving illumination pattern under the safe condition.',
      },
      {
        id: 'b-4',
        text: 'Confirm that the system initializes properly and is ready for operation.',
      },
    ],
  },
  {
    id: 'C',
    title: 'C. Final Inspection',
    items: [
      {
        id: 'c-1',
        text: 'Ensure that the device remains securely attached to the vest.',
      },
      {
        id: 'c-2',
        text: 'Check that the OLED display and normal status indicator remain operational.',
      },
      {
        id: 'c-3',
        text: 'Ensure that no visible damage or abnormal operation is present.',
      },
    ],
  },
];
