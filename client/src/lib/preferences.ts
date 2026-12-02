import { useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, directionOf, isLocale, type Locale } from '@medicare/shared';

/**
 * Per-browser display preferences: language and theme. Stored in localStorage under
 * "mc-prefs" (the key the pre-paint script in index.html reads) and mirrored onto
 * <html> as lang, dir and data-theme. Signed-in users will sync them to their account.
 */
export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export interface Preferences {
  lang: Locale;
  theme: ThemePreference;
}

export const STORAGE_KEY = 'mc-prefs';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function read(): Preferences {
  let raw: Record<string, unknown> = {};
  try {
    raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {};
  } catch {
    // Unreadable storage: fall back to defaults.
  }
  return {
    lang: isLocale(raw.lang) ? raw.lang : DEFAULT_LOCALE,
    theme: raw.theme === 'light' || raw.theme === 'dark' ? raw.theme : 'system',
  };
}

let state: Preferences = read();
const listeners = new Set<() => void>();

export function resolveTheme(theme: ThemePreference): ResolvedTheme {
  if (theme !== 'system') return theme;
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

export function applyToDocument(prefs: Preferences): void {
  const root = document.documentElement;
  root.lang = prefs.lang;
  root.dir = directionOf(prefs.lang);
  root.dataset.theme = resolveTheme(prefs.theme);
}

export function getPreferences(): Preferences {
  return state;
}

export function setPreferences(patch: Partial<Preferences>): void {
  const themeChanges = patch.theme !== undefined && patch.theme !== state.theme;
  state = { ...state, ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the choice still applies for this visit.
  }
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (themeChanges && !reduced) {
    root.classList.add('theme-switching');
    window.setTimeout(() => root.classList.remove('theme-switching'), 450);
  }
  applyToDocument(state);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, getPreferences, getPreferences);
}

/** Follows the OS theme while the preference is "system". */
export function watchSystemTheme(): () => void {
  const media = window.matchMedia(DARK_QUERY);
  const onChange = () => {
    if (state.theme === 'system') {
      applyToDocument(state);
      listeners.forEach((listener) => listener());
    }
  };
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

/** Test helper: reload the state from storage. */
export function resetPreferencesForTests(): void {
  state = read();
}
