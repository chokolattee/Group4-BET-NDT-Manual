import { describe, it, expect, beforeEach } from 'vitest';

describe('Theme persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores and reads accent and mode preferences', () => {
    localStorage.setItem('manual-accent', 'yellow');
    localStorage.setItem('manual-mode', 'dark');
    expect(localStorage.getItem('manual-accent')).toBe('yellow');
    expect(localStorage.getItem('manual-mode')).toBe('dark');
  });
});
