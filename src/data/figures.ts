import type { Figure, PartRegion } from '../types/content';
import { vestData } from './vest';
import { labelsData } from './labels';
import { systemComponents } from './components';
import { ppeData } from './ppe';
import { img } from '../lib/asset';

const comp = (n: number) => {
  const c = systemComponents.find((x) => x.number === n)!;
  return {
    name: c.name,
    description: c.description,
    specs: c.specs ? [c.specs] : undefined,
  };
};

const region = (
  id: string,
  x: number,
  y: number,
  w = 10,
  h = 8,
  shape: 'rect' | 'ellipse' = 'rect'
): Pick<PartRegion, 'id' | 'shape' | 'box' | 'pin'> => ({
  id,
  shape,
  box: { x: Math.max(0, x - w / 2), y: Math.max(0, y - h / 2), w, h },
  pin: { x, y },
});

export const figures: Record<string, Figure> = {
  'fig-1': {
    id: 'fig-1',
    shortTitle: 'Vest Assembly',
    title: 'Figure 1. Side and Rear Views of the Vest Assembly',
    src: img('figures/fig1-vest-side-rear.png'),
    alt: 'Side and rear views of the high-visibility reflectorized vest.',
    width: 1649,
    height: 1106,
    parts: [
      { ...region('vest-1', 22.4, 27.4, 14, 16), ...vestData.features[0] },
      { ...region('vest-2', 25.2, 6.6, 14, 6), ...vestData.features[1] },
      { ...region('vest-3', 14.7, 59.2, 8, 20), ...vestData.features[2] },
      { ...region('vest-4', 18.5, 18.5, 10, 12), ...vestData.features[3] },
      { ...region('vest-5', 31.2, 73.7, 12, 12), ...vestData.features[4] },
      { ...region('vest-6', 38.8, 24.9, 12, 14), ...vestData.features[5] },
      { ...region('vest-7', 81.6, 11.3, 18, 6), ...vestData.features[6] },
    ],
  },
  'fig-2': {
    id: 'fig-2',
    shortTitle: 'Front Labels',
    title: 'Figure 2. Front View — Vest Safety Labels & Identification',
    src: img('figures/fig2-vest-front.png'),
    alt: 'Front view of the hi-vis vest showing safety labels.',
    width: 1102,
    height: 1420,
    parts: [
      { ...region('front-1', 24.7, 20.8, 16, 7), ...labelsData.frontLabels[0] },
      { ...region('front-2', 23.4, 31.7, 16, 9), ...labelsData.frontLabels[1] },
      { ...region('front-3', 71.7, 29.2, 12, 10), ...labelsData.frontLabels[2] },
      { ...region('front-4', 76.5, 38.5, 14, 7), ...labelsData.frontLabels[3] },
    ],
  },
  'fig-3': {
    id: 'fig-3',
    shortTitle: 'Back Labels',
    title: 'Figure 3. Back View — Vest Safety Labels & Identification',
    src: img('figures/fig3-vest-back.png'),
    alt: 'Rear view of the hi-vis vest showing warning signs and logos.',
    width: 1164,
    height: 1441,
    parts: [
      { ...region('back-1', 33.3, 26.4, 24, 5), ...labelsData.backLabels[0] },
      { ...region('back-2', 32.0, 34.4, 22, 5), ...labelsData.backLabels[1] },
      { ...region('back-3', 21.2, 45.0, 10, 10, 'ellipse'), ...labelsData.backLabels[2] },
      { ...region('back-4', 48.7, 53.4, 12, 12, 'ellipse'), ...labelsData.backLabels[3] },
      { ...region('back-5', 77.3, 47.1, 10, 10, 'ellipse'), ...labelsData.backLabels[4] },
    ],
  },
  'fig-4a': {
    id: 'fig-4a',
    shortTitle: 'Exploded View A',
    title: 'Figure 4 (View A). Electronic Device Assembly — Exploded Front View',
    src: img('figures/fig4a-exploded.png'),
    alt: 'Exploded front view of the electronic radiation alert device.',
    width: 542,
    height: 573,
    parts: [
      { ...region('comp-1', 86.5, 61.0, 9, 9), number: 1, ...comp(1) },
      { ...region('comp-2', 73.5, 53.5, 11, 8), number: 2, ...comp(2) },
      { ...region('comp-3', 54.0, 70.0, 13, 11), number: 3, ...comp(3) },
      { ...region('comp-4', 53.5, 50.0, 11, 9), number: 4, ...comp(4) },
      { ...region('comp-5', 46.0, 42.0, 9, 9), number: 5, ...comp(5) },
      { ...region('comp-6', 38.5, 44.5, 13, 9), number: 6, ...comp(6) },
      { ...region('comp-7', 22.0, 34.5, 9, 9, 'ellipse'), number: 7, ...comp(7) },
      { ...region('comp-8', 41.0, 12.5, 16, 14), number: 8, ...comp(8) },
      { ...region('comp-9', 46.0, 24.0, 16, 11), number: 9, ...comp(9) },
      { ...region('comp-10', 63.0, 20.5, 8, 8), number: 10, ...comp(10) },
      { ...region('comp-11', 67.5, 27.5, 10, 9), number: 11, ...comp(11) },
    ],
  },
  'fig-4b': {
    id: 'fig-4b',
    shortTitle: 'Exploded View B',
    title: 'Figure 4 (View B). Electronic Device Assembly — Exploded Rear View',
    src: img('figures/fig4b-exploded.png'),
    alt: 'Exploded rear view of the electronic radiation alert device.',
    width: 486,
    height: 539,
    parts: [
      { ...region('compb-3', 70.5, 64.5, 13, 11), number: 3, ...comp(3) },
      { ...region('compb-4', 66.0, 43.0, 11, 9), number: 4, ...comp(4) },
      { ...region('compb-5', 63.5, 31.0, 9, 9), number: 5, ...comp(5) },
      { ...region('compb-6', 55.5, 51.0, 13, 9), number: 6, ...comp(6) },
      { ...region('compb-8', 16.0, 72.5, 16, 14), number: 8, ...comp(8) },
      { ...region('compb-10', 50.0, 16.5, 8, 8), number: 10, ...comp(10) },
      { ...region('compb-11', 54.0, 28.0, 10, 9), number: 11, ...comp(11) },
      { ...region('compb-12', 67.0, 47.5, 9, 9, 'ellipse'), number: 12, ...comp(12) },
      { ...region('compb-13', 79.0, 42.0, 9, 8), number: 13, ...comp(13) },
    ],
  },
  'fig-5': {
    id: 'fig-5',
    shortTitle: 'PPE',
    title: 'Figure 5. Required Personal Protective Equipment (PPE)',
    src: img('figures/fig5-ppe.png'),
    alt: 'Radiographic Testing personnel wearing required PPE.',
    width: 1448,
    height: 1086,
    parts: [
      {
        ...region('ppe-hat', 51.0, 14.0, 14, 9, 'ellipse'),
        number: 1,
        name: ppeData.items[2].name,
        description: `${ppeData.items[2].purpose} Proper Use: ${ppeData.items[2].properUse}`,
      },
      {
        ...region('ppe-glasses', 51.5, 20.5, 12, 5, 'ellipse'),
        number: 2,
        name: ppeData.items[5].name,
        description: `${ppeData.items[5].purpose} Proper Use: ${ppeData.items[5].properUse}`,
      },
      {
        ...region('ppe-survey', 58.5, 35.0, 10, 10, 'ellipse'),
        number: 3,
        name: ppeData.items[0].name,
        description: `${ppeData.items[0].purpose} Proper Use: ${ppeData.items[0].properUse}`,
      },
      {
        ...region('ppe-vest', 52.0, 40.0, 18, 18, 'ellipse'),
        number: 4,
        name: ppeData.items[1].name,
        description: `${ppeData.items[1].purpose} Proper Use: ${ppeData.items[1].properUse}`,
      },
      {
        ...region('ppe-gloves', 47.5, 61.5, 12, 9, 'ellipse'),
        number: 5,
        name: ppeData.items[4].name,
        description: `${ppeData.items[4].purpose} Proper Use: ${ppeData.items[4].properUse}`,
      },
      {
        ...region('ppe-shoes', 51.0, 92.5, 14, 9, 'ellipse'),
        number: 6,
        name: ppeData.items[3].name,
        description: `${ppeData.items[3].purpose} Proper Use: ${ppeData.items[3].properUse}`,
      },
    ],
  },
};
