/** Interface languages. Turkish is the default; Arabic uses a right-to-left layout. */
export const LOCALES = ['tr', 'en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'tr';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function directionOf(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** Text stored in the database in every interface language (Json columns in the schema). */
export interface LocalizedText {
  tr: string;
  en: string;
  ar?: string;
}

/** Picks the text for a locale, falling back to Turkish, then English. */
export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.tr || text.en;
}

/** The hospital's time zone. Every date and time is shown in it. */
export const TIME_ZONE = 'Europe/Istanbul';
