'use client';

import { useCallback, useEffect, useState } from 'react';
import fr from './fr';
import en from './en';

const STORAGE_KEY = 'portfolio-locale';
const messages: Record<'fr' | 'en', Record<string, unknown>> = { fr, en };

function resolveKey(dict: Record<string, unknown>, parts: string[]): unknown {
  let current: unknown = dict;
  for (const part of parts) {
    if (!current || typeof current !== 'object' || !(part in (current as Record<string, unknown>))) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

export function useI18n(initialLocale: 'fr' | 'en' = 'fr') {
  const [locale, setLocale] = useState<'fr' | 'en'>(initialLocale);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'en' || stored === 'fr') {
          setLocale(stored);
          document.documentElement.setAttribute('lang', stored);
        }
      } catch (err) {
        console.warn('i18n storage read:', err);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === 'fr' ? 'en' : 'fr';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (err) {
        console.warn('i18n storage write:', err);
      }
      document.documentElement.setAttribute('lang', next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string, vars: Record<string, string | number> = {}): string => {
      const parts = key.split('.');
      const dict = messages[locale] || messages.fr;
      const value = resolveKey(dict, parts) ?? resolveKey(messages.fr, parts);
      if (typeof value !== 'string') return key;
      return value.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
    },
    [locale]
  );

  return { locale, t, toggleLocale };
}
