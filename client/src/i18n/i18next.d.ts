import 'i18next';
import type tr from './locales/tr.json';

/** Type-checked keys: t('nav.doctors') compiles, t('nav.typo') does not. */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof tr };
    returnNull: false;
  }
}
