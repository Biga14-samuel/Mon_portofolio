import { ref } from 'vue';
import fr from './fr.js';
import en from './en.js';

const STORAGE_KEY = 'portfolio-locale';

function getInitialLocale() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') {
      return stored;
    }
  } catch (err) {
    console.warn('i18n storage read:', err);
  }
  return 'fr';
}

const locale = ref(getInitialLocale());
const messages = { fr, en };

function resolveKey(dict, parts) {
  let current = dict;
  for (const part of parts) {
    if (!current || typeof current !== 'object' || !(part in current)) {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

/**
 * Resolve a dotted key like 'nav.about' from the active locale messages.
 * Supports {name} placeholder interpolation.
 */
function t(key, vars = {}) {
  const parts = key.split('.');
  const dict = messages[locale.value] || messages.fr;
  const value = resolveKey(dict, parts) ?? resolveKey(messages.fr, parts);
  if (typeof value !== 'string') return key;
  return value.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

function toggleLocale() {
  locale.value = locale.value === 'fr' ? 'en' : 'fr';
  try {
    localStorage.setItem(STORAGE_KEY, locale.value);
  } catch (err) {
    console.warn('i18n storage write:', err);
  }
  document.documentElement.setAttribute('lang', locale.value);
}

// Initialize lang attribute
if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('lang', locale.value);
}

export function useI18n() {
  return { locale, t, toggleLocale };
}
