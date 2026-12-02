import type { DoctorTitle, LocalizedText } from '@medicare/shared';

/**
 * 10 fictional doctors. Names deliberately use every Turkish letter
 * (ç, ğ, ı, İ, ö, ş, ü) so search and sorting are exercised from day one.
 */
export interface DoctorSeed {
  id: string;
  title: DoctorTitle;
  firstName: string;
  lastName: string;
  departmentCode: string;
  specialty: LocalizedText;
  languages: string[];
  experienceYears: number;
  examFeeKurus: number;
}

export const doctors: DoctorSeed[] = [
  {
    id: 'ayse-yildirim',
    title: 'PROF_DR',
    firstName: 'Ayşe',
    lastName: 'Yıldırım',
    departmentCode: 'KARDIYOLOJI',
    specialty: {
      tr: 'Girişimsel Kardiyoloji',
      en: 'Interventional Cardiology',
      ar: 'أمراض القلب التداخلية',
    },
    languages: ['tr', 'en'],
    experienceYears: 24,
    examFeeKurus: 350000,
  },
  {
    id: 'mehmet-kaya',
    title: 'UZM_DR',
    firstName: 'Mehmet',
    lastName: 'Kaya',
    departmentCode: 'DAHILIYE',
    specialty: {
      tr: 'Diyabet ve Metabolizma',
      en: 'Diabetes and Metabolism',
      ar: 'السكري والاستقلاب',
    },
    languages: ['tr', 'en', 'ar'],
    experienceYears: 15,
    examFeeKurus: 250000,
  },
  {
    id: 'hakan-erdem',
    title: 'UZM_DR',
    firstName: 'Hakan',
    lastName: 'Erdem',
    departmentCode: 'DAHILIYE',
    specialty: {
      tr: 'Check-up ve Koruyucu Hekimlik',
      en: 'Check-ups and Preventive Medicine',
      ar: 'الفحص الدوري والطب الوقائي',
    },
    languages: ['tr', 'de'],
    experienceYears: 11,
    examFeeKurus: 250000,
  },
  {
    id: 'zeynep-arslan',
    title: 'DOC_DR',
    firstName: 'Zeynep',
    lastName: 'Arslan',
    departmentCode: 'KADIN_DOGUM',
    specialty: { tr: 'Riskli Gebelik', en: 'High-Risk Pregnancy', ar: 'الحمل عالي الخطورة' },
    languages: ['tr', 'en'],
    experienceYears: 18,
    examFeeKurus: 300000,
  },
  {
    id: 'burak-sahin',
    title: 'OP_DR',
    firstName: 'Burak',
    lastName: 'Şahin',
    departmentCode: 'ORTOPEDI',
    specialty: {
      tr: 'Spor Yaralanmaları ve Artroskopi',
      en: 'Sports Injuries and Arthroscopy',
      ar: 'إصابات الملاعب وتنظير المفاصل',
    },
    languages: ['tr', 'en'],
    experienceYears: 13,
    examFeeKurus: 250000,
  },
  {
    id: 'elif-celik',
    title: 'UZM_DR',
    firstName: 'Elif',
    lastName: 'Çelik',
    departmentCode: 'COCUK_SAGLIGI',
    specialty: {
      tr: 'Yenidoğan ve Büyüme Takibi',
      en: 'Newborn Care and Growth',
      ar: 'رعاية حديثي الولادة ومتابعة النمو',
    },
    languages: ['tr', 'ar'],
    experienceYears: 9,
    examFeeKurus: 250000,
  },
  {
    id: 'can-ozturk',
    title: 'OP_DR',
    firstName: 'Can',
    lastName: 'Öztürk',
    departmentCode: 'GOZ',
    specialty: {
      tr: 'Katarakt ve Refraktif Cerrahi',
      en: 'Cataract and Refractive Surgery',
      ar: 'جراحة الساد وتصحيح النظر',
    },
    languages: ['tr', 'en'],
    experienceYears: 16,
    examFeeKurus: 250000,
  },
  {
    id: 'selin-aydin',
    title: 'OP_DR',
    firstName: 'Selin',
    lastName: 'Aydın',
    departmentCode: 'KBB',
    specialty: {
      tr: 'Rinoloji ve Uyku Apnesi',
      en: 'Rhinology and Sleep Apnoea',
      ar: 'أمراض الأنف وانقطاع النفس النومي',
    },
    languages: ['tr', 'en'],
    experienceYears: 10,
    examFeeKurus: 250000,
  },
  {
    id: 'mustafa-dogan',
    title: 'PROF_DR',
    firstName: 'Mustafa',
    lastName: 'Doğan',
    departmentCode: 'NOROLOJI',
    specialty: { tr: 'Baş Ağrısı ve Epilepsi', en: 'Headache and Epilepsy', ar: 'الصداع والصرع' },
    languages: ['tr', 'en', 'ar'],
    experienceYears: 27,
    examFeeKurus: 350000,
  },
  {
    id: 'irem-koc',
    title: 'UZM_DR',
    firstName: 'İrem',
    lastName: 'Koç',
    departmentCode: 'DERMATOLOJI',
    specialty: {
      tr: 'Kozmetik ve Çocuk Dermatolojisi',
      en: 'Cosmetic and Paediatric Dermatology',
      ar: 'الأمراض الجلدية التجميلية وجلدية الأطفال',
    },
    languages: ['tr', 'en'],
    experienceYears: 8,
    examFeeKurus: 250000,
  },
];
