import type { LimitationItem } from '../types/content';

export const systemLimitations: LimitationItem[] = [
  {
    number: 1,
    title: 'Gamma Radiation Detection Only',
    detail:
      'Intended for gamma radiation monitoring; does not provide alpha or beta radiation monitoring.',
  },
  {
    number: 2,
    title: 'Prototype Accuracy and Calibration',
    detail:
      'Measurement accuracy depends on detector specifications and calibration methods. The device must be checked against an appropriate reference instrument to evaluate its performance.',
  },
  {
    number: 3,
    title: 'Battery-Dependent Operation',
    detail:
      'Operates on a rechargeable 3.7 V, 5000 mAh lithium-ion battery; operating duration depends on actual power consumption and operating conditions.',
  },
  {
    number: 4,
    title: 'Not a Replacement for Certified Survey Meter',
    detail:
      'Provides supplementary monitoring and alerting only; does not replace a certified personal survey meter or other approved radiation monitoring equipment.',
  },
  {
    number: 5,
    title: 'Prototype Application',
    detail:
      'Developed for academic research and evaluation at TUP – Taguig. Not yet approved for independent use in actual industrial radiographic testing operations.',
  },
  {
    number: 6,
    title: 'Limited Environmental Evaluation',
    detail:
      'Has not undergone long-term testing across different industrial radiography environments; performance may vary with environmental and operating conditions.',
  },
];
