export type ProcedureStepV3 = {
  step: number;
  instruction: string;
  photos: string[];
};

export const procedureIntro =
  'This section provides the step-by-step instructions for the proper assembly, wearing, operation, and handling of the Vest-Clipped Wearable Radiation Safety Alert System. It guides users in attaching the prototype to the reflectorized vest, connecting the LED lights, activating the system, monitoring radiation levels, and properly shutting down the prototype after use. Following these procedures ensures proper operation and handling of the prototype.';

export const procedureSteps: ProcedureStepV3[] = [
  {
    step: 1,
    instruction:
      'Attach the radiation alert device to the vest using the primary Velcro attachment.',
    photos: ['steps/step-01.png'],
  },
  {
    step: 2,
    instruction:
      'Secure the secondary attachment to ensure that the device is firmly mounted.',
    photos: ['steps/step-02.png'],
  },
  {
    step: 3,
    instruction:
      "Connect the vest's LED light connector to the designated port on the side of the device.",
    photos: ['steps/step-03.png'],
  },
  {
    step: 4,
    instruction: 'Press the power button to turn on the device.',
    photos: ['steps/step-04.png'],
  },
  {
    step: 5,
    instruction: 'Check the OLED display to ensure that the device is operating properly.',
    photos: ['steps/step-05.png'],
  },
  {
    step: 6,
    instruction:
      'Wear the vest and fasten the side buckles securely.',
    photos: ['steps/step-06.png'],
  },
  {
    step: 7,
    instruction: 'The GM detector continuously detects gamma radiation. The OLED displays  CPM, µSv/h, and radiation status for viewing from the front. Observe the LED, buzzer, and vibration alerts during operation.',
    photos: ['steps/step-07a.png', 'steps/step-07b.png'],
  },
  {
    step: 8,
    instruction:
      'After use, turn off the device, disconnect the LED connector, and remove the vest.',
    photos: ['steps/step-08a.png', 'steps/step-08b.png', 'steps/step-08c.png', 'steps/step-08d.png'],
  },
  {
    step: 9,
    instruction: 'Detach the device and store the vest and equipment properly.',
    photos: ['steps/step-09.png'],
  },
];
