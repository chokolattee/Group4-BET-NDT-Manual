import type { TroubleshootingIssue } from '../types/content';

export const troubleshootingIntro =
  'This section provides basic troubleshooting guidelines for common prototype problems and their recommended solutions. Any internal malfunction must be reported to authorized personnel. Users must not attempt to open or repair the prototype.';

export const troubleshootingIssues: TroubleshootingIssue[] = [
  {
    id: 'no-power',
    problem: 'Device does not turn on',
    cause: 'Battery discharged, push button malfunction, or loose connection',
    action:
      'Check the battery status using the approved method. Ensure the device is properly charged. If it still does not turn on, report the problem to the project team. Do not open the enclosure.',
    severity: 'Check',
  },
  {
    id: 'oled-blank',
    problem: 'OLED display is blank',
    cause: 'Power supply issue, display malfunction, or connection fault',
    action:
      'Switch off the device. Check externally accessible connections. If the display remains blank, report the issue to authorized personnel.',
    severity: 'Check',
  },
  {
    id: 'unstable-reading',
    problem: 'Radiation reading appears unstable or unexpected',
    cause: 'Detector condition, calibration issue, or environmental variation',
    action:
      'Stop the test and report the abnormal reading. Verify the reading only through an approved testing procedure using a suitable reference instrument.',
    severity: 'Stop & Report',
  },
  {
    id: 'led-no-response',
    problem: 'LED indicator does not respond',
    cause: 'LED malfunction, wiring issue, or firmware problem',
    action:
      'Stop the evaluation and report the failed indicator. Do not continue testing if the warning system is not functioning properly.',
    severity: 'Stop & Report',
  },
  {
    id: 'buzzer-silent',
    problem: 'Buzzer is not audible',
    cause: 'Buzzer malfunction, wiring issue, or obstruction',
    action:
      'Stop the evaluation and report the problem. Do not assume that the other warning indicators can fully compensate for the failed buzzer.',
    severity: 'Stop & Report',
  },
  {
    id: 'vibration-none',
    problem: 'Vibration alert is not felt',
    cause: 'Vibration motor malfunction or connection fault',
    action:
      'Stop the evaluation and report the problem to the project team for inspection.',
    severity: 'Stop & Report',
  },
  {
    id: 'sd-error',
    problem: 'SD card is not detected or no file is saved',
    cause:
      'SD card not inserted properly, incompatible card, insufficient storage, or module malfunction',
    action:
      'Power down the device before checking the SD card. Ensure that the approved SD card is properly inserted. Verify data logging during a supervised test.',
    severity: 'Check',
  },
  {
    id: 'overheating',
    problem: 'Device becomes unusually hot, produces an unusual smell, or battery appears damaged',
    cause: 'Possible electrical or battery malfunction',
    action:
      'Stop using the device immediately. Disconnect it from the charger if applicable and notify the supervising personnel. Do not reuse the device until it has been inspected.',
    severity: 'Critical',
  },
];
