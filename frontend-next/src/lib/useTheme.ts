'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'light') {
          setIsDark(false);
          document.documentElement.removeAttribute('data-theme');
          return;
        }
        if (stored === 'dark' || window.matchMedia('(prefers-color-scheme: dark)').matches) {
          setIsDark(true);
          document.documentElement.setAttribute('data-theme', 'dark');
          return;
        }
        setIsDark(false);
        document.documentElement.removeAttribute('data-theme');
      } catch (err) {
        console.warn('theme storage read:', err);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch (err) {
        console.warn('theme storage write:', err);
      }
      return next;
    });
  }, []);

  return { isDark, toggleTheme };
}
