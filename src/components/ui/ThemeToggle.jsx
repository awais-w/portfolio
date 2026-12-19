import React, { useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const STORAGE_KEY = 'color-scheme';

const getSystemScheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const getMetaEl = () => document.querySelector('meta[name="color-scheme"]');

const readStoredScheme = () => {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
};

const applyMetaScheme = (stored) => {
  const meta = getMetaEl();
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
};

const ThemeToggle = () => {
  // Keep in sync across browser tabs via storage event
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        applyMetaScheme(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggle = () => {
    const systemScheme = getSystemScheme();
    const stored = readStoredScheme();
    const rendered = stored ?? systemScheme;
    const target = rendered === 'dark' ? 'light' : 'dark';

    // Only store when diverging from system; remove stored value when returning to system
    if (target !== systemScheme) {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Still apply to current page even if storage is unavailable
      }
      applyMetaScheme(target);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      applyMetaScheme(null);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-pill border border-hairline text-ink-secondary hover:text-ink hover:bg-pill-hover transition-colors cursor-pointer"
    >
      <span className="theme-icon-to-light items-center justify-center">
        <Sun className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="theme-icon-to-dark items-center justify-center">
        <Moon className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
};

export default ThemeToggle;
