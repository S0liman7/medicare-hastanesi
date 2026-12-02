import type { PublicHospitalInfo } from '@medicare/shared';

/**
 * Hospital details for the website and the get_hospital_info assistant tool.
 * MediCare Hastanesi is fictional; the address and numbers are demo values.
 */
export const hospital: Omit<PublicHospitalInfo, 'stats'> & {
  stats: Omit<PublicHospitalInfo['stats'], 'polyclinics'>;
} = {
  name: 'MediCare Hastanesi',
  address: {
    line: 'Sağlık Vadisi Caddesi No: 12',
    district: 'Ataşehir',
    province: 'İstanbul',
    postalCode: '34758',
  },
  coordinates: { lat: 40.9921, lng: 29.1239 },
  phones: { callCenter: '+902165550100', emergency: '112' },
  email: 'iletisim@medicare.example',
  hours: {
    outpatient: {
      tr: 'Hafta içi 08:00–20:00',
      en: 'Weekdays 08:00–20:00',
      ar: 'أيام الأسبوع 08:00–20:00',
    },
    saturday: { tr: 'Cumartesi 09:00–17:00', en: 'Saturday 09:00–17:00', ar: 'السبت 09:00–17:00' },
    emergency: { tr: '7/24 açık', en: 'Open 24/7', ar: 'مفتوح على مدار الساعة' },
  },
  visitingHours: {
    tr: 'Her gün 13:00–15:00 ve 18:00–20:00. Yoğun bakımda 14:00–14:30.',
    en: 'Daily 13:00–15:00 and 18:00–20:00. Intensive care 14:00–14:30.',
    ar: 'يوميًا 13:00–15:00 و18:00–20:00. العناية المركزة 14:00–14:30.',
  },
  parking: {
    tr: '300 araçlık kapalı otopark. Hastalarımıza ilk 3 saat ücretsiz; vale hizmeti var.',
    en: 'Covered car park for 300 cars. The first 3 hours are free for patients; valet service available.',
    ar: 'موقف مغطى يتسع لـ300 سيارة. الساعات الثلاث الأولى مجانية للمرضى، مع خدمة صفّ السيارات.',
  },
  transport: [
    {
      tr: 'M4 Kadıköy–Tavşantepe metrosu, Kozyatağı istasyonu: 10 dakika yürüme.',
      en: 'M4 Kadıköy–Tavşantepe metro, Kozyatağı station: a 10-minute walk.',
      ar: 'مترو M4 قاضي كوي–تافشان تبه، محطة كوزياتاغي: 10 دقائق سيرًا على الأقدام.',
    },
    {
      tr: 'Kozyatağı metro çıkışından her 20 dakikada bir ücretsiz hastane servisi.',
      en: 'Free hospital shuttle every 20 minutes from the Kozyatağı metro exit.',
      ar: 'حافلة مجانية للمستشفى كل 20 دقيقة من مخرج مترو كوزياتاغي.',
    },
    {
      tr: 'Otobüs: Ataşehir Bulvarı durağı, hastaneye 2 dakika.',
      en: 'Bus: Ataşehir Bulvarı stop, 2 minutes from the hospital.',
      ar: 'الحافلة: موقف شارع أتاشهير، على بعد دقيقتين من المستشفى.',
    },
  ],
  stats: { foundedYear: 1998, beds: 250, annualVisits: 120000 },
};
