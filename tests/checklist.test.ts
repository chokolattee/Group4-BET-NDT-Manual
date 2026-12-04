import { describe, it, expect } from 'vitest';
import { checklistGroups } from '../src/data/checklist';

describe('Pre-use checklist data', () => {
  it('has 3 groups (A, B, C) totaling 10 items', () => {
    expect(checklistGroups).toHaveLength(3);
    const total = checklistGroups.reduce((sum, g) => sum + g.items.length, 0);
    expect(total).toBe(10);
  });
});
