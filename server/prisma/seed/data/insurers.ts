import type { PublicInsurer } from '@medicare/shared';

/**
 * Contracted insurers. Apart from SGK (the state social security institution,
 * shown as text only), these companies are invented for the demo; their logos
 * are generated monograms, never real brand marks.
 */
export const insurers: PublicInsurer[] = [
  { code: 'SGK', name: 'SGK', type: 'SGK', monogram: 'SGK', color: '#0B1F3A' },
  {
    code: 'LALEZAR',
    name: 'Lalezar Sigorta',
    type: 'PRIVATE_INSURANCE',
    monogram: 'LS',
    color: '#B4235A',
  },
  {
    code: 'MAVI_LIMAN',
    name: 'Mavi Liman Sağlık',
    type: 'PRIVATE_INSURANCE',
    monogram: 'ML',
    color: '#1D5FD1',
  },
  {
    code: 'PUSULA',
    name: 'Pusula Sigorta',
    type: 'PRIVATE_INSURANCE',
    monogram: 'PS',
    color: '#B45309',
  },
  {
    code: 'CINARALTI',
    name: 'Çınaraltı Hayat',
    type: 'SUPPLEMENTARY',
    monogram: 'ÇH',
    color: '#15803D',
  },
  {
    code: 'YELKEN',
    name: 'Yelken Sigorta',
    type: 'SUPPLEMENTARY',
    monogram: 'YS',
    color: '#0E7490',
  },
  {
    code: 'GOKTASI',
    name: 'Göktaşı Sağlık',
    type: 'PRIVATE_INSURANCE',
    monogram: 'GS',
    color: '#6D28D9',
  },
];
