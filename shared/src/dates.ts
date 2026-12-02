import { TIME_ZONE, type Locale } from './locale';

/**
 * Dates and times, always in Europe/Istanbul: DD.MM.YYYY and 24-hour HH:mm,
 * in every interface language (month and weekday names follow the language).
 */
const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  timeZone: TIME_ZONE,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

const timeFormat = new Intl.DateTimeFormat('tr-TR', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const intlLocale: Record<Locale, string> = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-u-nu-latn' };

type DateInput = Date | string | number;
const toDate = (value: DateInput) => (value instanceof Date ? value : new Date(value));

/** "02.12.2026" */
export function formatDate(value: DateInput): string {
  return dateFormat.format(toDate(value));
}

/** "09:30" */
export function formatTime(value: DateInput): string {
  return timeFormat.format(toDate(value));
}

/** "02.12.2026 09:30" */
export function formatDateTime(value: DateInput): string {
  return `${formatDate(value)} ${formatTime(value)}`;
}

/** "2 Aralık 2026 Çarşamba" / "Wednesday 2 December 2026" / Arabic month and weekday names. */
export function formatLongDate(value: DateInput, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    timeZone: TIME_ZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(toDate(value));
}

/** Calendar date in Istanbul as "YYYY-MM-DD" (for holiday lookups and day keys). */
export function istanbulDateKey(value: DateInput): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(toDate(value));
  return parts;
}
