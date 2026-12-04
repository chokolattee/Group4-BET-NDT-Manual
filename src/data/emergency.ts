import type { EmergencySituation } from '../types/content';

export const emergencyData = {
  intro:
    'Emergency procedures must be followed whenever an unexpected radiation warning, device malfunction, or electrical or battery-related problem occurs during operation. The prototype is intended only as an additional radiation-monitoring and alerting aid for academic evaluation. It is not a certified emergency-response instrument and must not replace established radiation-safety procedures or the instructions of the Radiation Safety Officer (RSO).',
  radiationEmergencyTitle: 'Radiation-Related Emergency',
  radiationEmergencyText:
    "If a suspected radiation incident, unexpected radioactive source condition, or radiation alarm occurs, immediately stop the activity and follow the facility's approved emergency response procedures. Do not approach, touch, or attempt to handle the radioactive source. Immediately notify the RSO and authorized emergency personnel.",
  radiationActions: [
    'Immediately stop the activity',
    'Do not approach, touch, or handle the radioactive source',
    'Notify the RSO and authorized emergency personnel',
  ],
  situations: [
    {
      id: 'unexpected-warning',
      situation: 'Unexpected radiation warning during a supervised demonstration',
      response:
        'Stop the activity immediately and follow the instructions of the supervising instructor or RSO. Do not approach or attempt to inspect the radiation source.',
    },
    {
      id: 'sudden-failure',
      situation: 'Prototype suddenly fails during testing',
      response:
        'Stop the evaluation and do not rely on the malfunctioning device. Notify the instructor or project team and follow the approved test-site safety procedures.',
    },
    {
      id: 'battery-hazard',
      situation: 'Battery overheating, swelling, smoke, or unusual odor',
      response:
        "Stop using the device immediately. Keep people away from the affected equipment and notify supervising personnel. Follow the facility's battery or electrical emergency procedures. Do not touch or puncture the battery.",
    },
    {
      id: 'equipment-damage',
      situation: 'Device or vest becomes damaged',
      response:
        'Stop using the equipment and remove it from service when safe. Inform the supervising personnel and have the damaged equipment inspected before using it again.',
    },
  ] as EmergencySituation[],
};
