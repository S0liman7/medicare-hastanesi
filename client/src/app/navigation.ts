import type { ParseKeys } from 'i18next';

/** Sections of the home page reachable from the main menu (ids are Turkish slugs). */
export const SECTION_LINKS = [
  { id: 'poliklinikler', label: 'nav.polyclinics' },
  { id: 'doktorlar', label: 'nav.doctors' },
  { id: 'kurumlar', label: 'nav.insurers' },
  { id: 'sss', label: 'nav.faq' },
  { id: 'ulasim', label: 'nav.contact' },
] as const satisfies readonly { id: string; label: ParseKeys }[];

export const ROUTES = {
  home: '/',
  login: '/giris',
  booking: '/randevu',
  design: '/tasarim',
  privacyNotice: '/kvkk',
  cookies: '/cerez-politikasi',
  patientRights: '/hasta-haklari',
} as const;

export const sectionHref = (id: string) => `/#${id}`;
