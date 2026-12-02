import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LOCALE, LOCALES } from '@medicare/shared';
import { getPreferences } from '@/lib/preferences';
import ar from './locales/ar.json';
import en from './locales/en.json';
import tr from './locales/tr.json';

/**
 * i18next. Turkish is the default and the source of the key types (tr.json);
 * English and Arabic must have the same keys (checked in i18n.test.ts).
 * Arabic switches the whole layout to right-to-left via <html dir="rtl">.
 */
void i18n.use(initReactI18next).init({
  resources: { tr: { translation: tr }, en: { translation: en }, ar: { translation: ar } },
  lng: getPreferences().lang,
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: [...LOCALES],
  interpolation: { escapeValue: false },
  returnNull: false,
  initAsync: false,
});

export default i18n;
