import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '../types';

const STORAGE_KEY = 'cova-theme';

function initialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'system' || saved === 'light' ? saved : 'dark';
  } catch {
    // Storage may be disabled. Theme changes still work for the current tab.
    return 'dark';
  }
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(initialTheme);

  useEffect(() => {
    const system = mode === 'system' ? window.matchMedia?.('(prefers-color-scheme: light)') : undefined;
    const apply = () => {
      const light = mode === 'light' || Boolean(system?.matches);
      document.documentElement.classList.toggle('light', light);
      document.documentElement.style.colorScheme = light ? 'light' : 'dark';
    };
    apply();
    system?.addEventListener?.('change', apply);
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      console.warn('Theme preference is only available for this tab.');
    }
    return () => system?.removeEventListener?.('change', apply);
  }, [mode]);

  const cycle = useCallback(() => {
    setMode((current) => (current === 'dark' ? 'light' : current === 'light' ? 'system' : 'dark'));
  }, []);

  return { mode, setMode, cycle };
}
