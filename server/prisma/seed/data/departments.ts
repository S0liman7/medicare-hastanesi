import type { PublicDepartment } from '@medicare/shared';

/**
 * The 10 departments from the spec: 9 polyclinics + the emergency department.
 * Served by the public API in phase 1; loaded into PostgreSQL by the seed in phase 2.
 */
export type DepartmentSeed = Omit<PublicDepartment, 'doctorCount'> & { displayOrder: number };

export const departments: DepartmentSeed[] = [
  {
    code: 'DAHILIYE',
    slug: 'dahiliye',
    name: { tr: 'İç Hastalıkları (Dahiliye)', en: 'Internal Medicine', ar: 'الأمراض الباطنية' },
    description: {
      tr: 'Diyabet, tansiyon, tiroit ve sindirim sorunlarının tanı ve takibi; check-up programları.',
      en: 'Diagnosis and follow-up of diabetes, blood pressure, thyroid and digestive problems, plus check-up programmes.',
      ar: 'تشخيص ومتابعة السكري وضغط الدم والغدة الدرقية ومشكلات الجهاز الهضمي، وبرامج الفحص الشامل.',
    },
    icon: 'stethoscope',
    isPolyclinic: true,
    isEmergency: false,
    location: {
      tr: 'A Blok, Zemin Kat',
      en: 'Block A, ground floor',
      ar: 'المبنى A، الطابق الأرضي',
    },
    displayOrder: 1,
  },
  {
    code: 'KARDIYOLOJI',
    slug: 'kardiyoloji',
    name: { tr: 'Kardiyoloji', en: 'Cardiology', ar: 'أمراض القلب' },
    description: {
      tr: 'Ritim bozuklukları, koroner hastalıklar, EKG, efor testi ve ekokardiyografi.',
      en: 'Heart rhythm disorders, coronary disease, ECG, stress testing and echocardiography.',
      ar: 'اضطرابات نظم القلب وأمراض الشرايين التاجية وتخطيط القلب واختبار الجهد وتصوير القلب بالصدى.',
    },
    icon: 'heart-pulse',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'A Blok, 1. Kat', en: 'Block A, 1st floor', ar: 'المبنى A، الطابق الأول' },
    displayOrder: 2,
  },
  {
    code: 'ORTOPEDI',
    slug: 'ortopedi',
    name: {
      tr: 'Ortopedi ve Travmatoloji',
      en: 'Orthopaedics and Traumatology',
      ar: 'جراحة العظام والمفاصل',
    },
    description: {
      tr: 'Kırıklar, spor yaralanmaları, eklem ağrıları, bel ve boyun fıtığı tedavisi.',
      en: 'Fractures, sports injuries, joint pain, and lower-back and neck hernia treatment.',
      ar: 'علاج الكسور وإصابات الملاعب وآلام المفاصل والانزلاق الغضروفي في الظهر والرقبة.',
    },
    icon: 'bone',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'B Blok, 1. Kat', en: 'Block B, 1st floor', ar: 'المبنى B، الطابق الأول' },
    displayOrder: 3,
  },
  {
    code: 'KADIN_DOGUM',
    slug: 'kadin-dogum',
    name: {
      tr: 'Kadın Hastalıkları ve Doğum',
      en: 'Obstetrics and Gynaecology',
      ar: 'أمراض النساء والتوليد',
    },
    description: {
      tr: 'Gebelik takibi, doğum, jinekolojik muayene ve kadın sağlığı taramaları.',
      en: 'Pregnancy follow-up, childbirth, gynaecological examinations and women’s health screening.',
      ar: 'متابعة الحمل والولادة والفحص النسائي وفحوصات صحة المرأة الدورية.',
    },
    icon: 'baby',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'B Blok, 2. Kat', en: 'Block B, 2nd floor', ar: 'المبنى B، الطابق الثاني' },
    displayOrder: 4,
  },
  {
    code: 'COCUK_SAGLIGI',
    slug: 'cocuk-sagligi',
    name: { tr: 'Çocuk Sağlığı ve Hastalıkları', en: 'Paediatrics', ar: 'طب الأطفال' },
    description: {
      tr: 'Yenidoğandan ergenliğe büyüme takibi, aşılar ve çocukluk çağı hastalıkları.',
      en: 'Growth monitoring, vaccinations and childhood illnesses, from newborns to teenagers.',
      ar: 'متابعة النمو واللقاحات وأمراض الطفولة من حديثي الولادة حتى سن المراهقة.',
    },
    icon: 'smile',
    isPolyclinic: true,
    isEmergency: false,
    location: {
      tr: 'B Blok, Zemin Kat',
      en: 'Block B, ground floor',
      ar: 'المبنى B، الطابق الأرضي',
    },
    displayOrder: 5,
  },
  {
    code: 'GOZ',
    slug: 'goz',
    name: { tr: 'Göz Hastalıkları', en: 'Ophthalmology', ar: 'طب العيون' },
    description: {
      tr: 'Görme muayenesi, katarakt, glokom, retina hastalıkları ve çocuk göz sağlığı.',
      en: 'Eye examinations, cataract, glaucoma, retinal disease and children’s eye health.',
      ar: 'فحص النظر وعلاج الساد والزرق وأمراض الشبكية وصحة عيون الأطفال.',
    },
    icon: 'eye',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'A Blok, 2. Kat', en: 'Block A, 2nd floor', ar: 'المبنى A، الطابق الثاني' },
    displayOrder: 6,
  },
  {
    code: 'KBB',
    slug: 'kbb',
    name: {
      tr: 'Kulak Burun Boğaz (KBB)',
      en: 'Ear, Nose and Throat (ENT)',
      ar: 'الأنف والأذن والحنجرة',
    },
    description: {
      tr: 'Sinüzit, işitme kaybı, bademcik ve geniz eti, horlama ve ses sorunları.',
      en: 'Sinusitis, hearing loss, tonsils and adenoids, snoring and voice problems.',
      ar: 'التهاب الجيوب الأنفية وضعف السمع واللوزتان واللحمية والشخير ومشكلات الصوت.',
    },
    icon: 'ear',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'A Blok, 2. Kat', en: 'Block A, 2nd floor', ar: 'المبنى A، الطابق الثاني' },
    displayOrder: 7,
  },
  {
    code: 'NOROLOJI',
    slug: 'noroloji',
    name: { tr: 'Nöroloji', en: 'Neurology', ar: 'طب الأعصاب' },
    description: {
      tr: 'Baş ağrısı ve migren, epilepsi, inme sonrası takip, uyku ve hafıza bozuklukları.',
      en: 'Headache and migraine, epilepsy, care after a stroke, and sleep and memory disorders.',
      ar: 'الصداع والشقيقة والصرع والمتابعة بعد السكتة الدماغية واضطرابات النوم والذاكرة.',
    },
    icon: 'brain',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'A Blok, 3. Kat', en: 'Block A, 3rd floor', ar: 'المبنى A، الطابق الثالث' },
    displayOrder: 8,
  },
  {
    code: 'DERMATOLOJI',
    slug: 'dermatoloji',
    name: { tr: 'Dermatoloji (Cildiye)', en: 'Dermatology', ar: 'الأمراض الجلدية' },
    description: {
      tr: 'Akne, egzama, sedef, ben takibi ve saç ile tırnak hastalıkları.',
      en: 'Acne, eczema, psoriasis, mole checks, and hair and nail conditions.',
      ar: 'حب الشباب والإكزيما والصدفية ومتابعة الشامات وأمراض الشعر والأظافر.',
    },
    icon: 'scan-face',
    isPolyclinic: true,
    isEmergency: false,
    location: { tr: 'A Blok, 3. Kat', en: 'Block A, 3rd floor', ar: 'المبنى A، الطابق الثالث' },
    displayOrder: 9,
  },
  {
    code: 'ACIL',
    slug: 'acil',
    name: { tr: 'Acil Servis', en: 'Emergency Department', ar: 'قسم الطوارئ' },
    description: {
      tr: '7/24 açık yetişkin ve çocuk acil servisi, gözlem odaları. Hayati tehlikede 112’yi arayın.',
      en: 'Adult and paediatric emergency care, open 24/7, with observation rooms. In a life-threatening emergency, call 112.',
      ar: 'طوارئ للبالغين والأطفال على مدار الساعة مع غرف مراقبة. في الحالات المهددة للحياة اتصل بالرقم 112.',
    },
    icon: 'siren',
    isPolyclinic: false,
    isEmergency: true,
    location: {
      tr: 'C Blok, Zemin Kat (ayrı giriş)',
      en: 'Block C, ground floor (separate entrance)',
      ar: 'المبنى C، الطابق الأرضي (مدخل مستقل)',
    },
    displayOrder: 10,
  },
];
