import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AccentTheme, ModePreference, ResolvedMode } from '../../types/content';

type ThemeContextValue = {
  accent: AccentTheme;
  setAccent: (a: AccentTheme) => void;
  modePreference: ModePreference;
  setModePreference: (m: ModePreference) => void;
  resolvedMode: ResolvedMode;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemMode(): ResolvedMode {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentTheme>(() => {
    try {
      const saved = localStorage.getItem('manual-accent');
      if (saved === 'green' || saved === 'yellow' || saved === 'red') return saved;
    } catch {
      // ignore
    }
    return 'green';
  });

  const [modePreference, setModePreferenceState] = useState<ModePreference>(() => {
    try {
      const saved = localStorage.getItem('manual-mode');
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  const [systemMode, setSystemMode] = useState<ResolvedMode>(getSystemMode);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemMode(e.matches ? 'dark' : 'light');
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const resolvedMode: ResolvedMode = modePreference === 'system' ? systemMode : modePreference;

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    document.documentElement.setAttribute('data-mode', resolvedMode);
  }, [accent, resolvedMode]);

  const setAccent = (a: AccentTheme) => {
    setAccentState(a);
    try {
      localStorage.setItem('manual-accent', a);
    } catch {
      // ignore
    }
  };

  const setModePreference = (m: ModePreference) => {
    setModePreferenceState(m);
    try {
      localStorage.setItem('manual-mode', m);
    } catch {
      // ignore
    }
  };

  return (
    <ThemeContext.Provider
      value={{ accent, setAccent, modePreference, setModePreference, resolvedMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
