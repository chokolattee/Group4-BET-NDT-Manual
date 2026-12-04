import { describe, it, expect } from 'vitest';
import { figures } from '../src/data/figures';

describe('Figure markers', () => {
  it('all markers have valid coordinates 0 <= x, y <= 100 and non-empty id/name', () => {
    for (const fig of Object.values(figures)) {
      for (const part of fig.parts) {
        expect(part.id.length).toBeGreaterThan(0);
        expect(part.name.length).toBeGreaterThan(0);
        expect(part.pin.x).toBeGreaterThanOrEqual(0);
        expect(part.pin.x).toBeLessThanOrEqual(100);
        expect(part.pin.y).toBeGreaterThanOrEqual(0);
        expect(part.pin.y).toBeLessThanOrEqual(100);
      }
    }
  });
});
