import { describe, expect, it } from 'vitest';
import {
  can,
  completeTckn,
  formatDate,
  formatDateTime,
  formatLongDate,
  formatTime,
  formatTrPhone,
  formatTry,
  formatTryWhole,
  foldTr,
  initialsOf,
  isValidTckn,
  isValidTrMobile,
  isYkn,
  istanbulDateKey,
  kdvOf,
  maskPhone,
  maskTckn,
  matchesSearch,
  normalizeTrMobile,
  parseTry,
  pickText,
  sortTr,
  telHref,
  trUpper,
} from './index';

const NBSP = ' ';

describe('T.C. Kimlik No', () => {
  it('accepts numbers that pass both checksum digits', () => {
    expect(isValidTckn('10000000146')).toBe(true);
    expect(isValidTckn(completeTckn('123456789'))).toBe(true);
  });

  it('rejects wrong length, leading zero, letters and bad checksums', () => {
    expect(isValidTckn('1000000014')).toBe(false);
    expect(isValidTckn('01234567890')).toBe(false);
    expect(isValidTckn('1000000014a')).toBe(false);
    expect(isValidTckn('10000000147')).toBe(false);
    expect(isValidTckn('10000000156')).toBe(false);
  });

  it('builds valid numbers for seed data, and recognises foreigner numbers', () => {
    for (const nine of ['100000001', '345678912', '987654321', '990000001']) {
      expect(isValidTckn(completeTckn(nine))).toBe(true);
    }
    expect(isYkn(completeTckn('990000001'))).toBe(true);
    expect(isYkn('10000000146')).toBe(false);
    expect(() => completeTckn('012345678')).toThrow();
  });

  it('masks all but the first 3 and last 2 digits', () => {
    expect(maskTckn('12345678945')).toBe('123******45');
  });
});

describe('phone numbers', () => {
  it('normalises the usual ways people type a mobile number', () => {
    for (const input of [
      '0532 123 45 67',
      '5321234567',
      '+90 532 123 45 67',
      '0090 (532) 123-45-67',
    ]) {
      expect(normalizeTrMobile(input)).toBe('+905321234567');
    }
  });

  it('rejects landlines and wrong lengths as mobiles', () => {
    expect(isValidTrMobile('0216 555 01 00')).toBe(false);
    expect(isValidTrMobile('0532 123 45')).toBe(false);
  });

  it('formats, masks and links numbers', () => {
    expect(formatTrPhone('+905321234567')).toBe('+90 532 123 45 67');
    expect(formatTrPhone('02165550100')).toBe('+90 216 555 01 00');
    expect(maskPhone('+905321234567')).toBe('+90 532 *** ** 67');
    expect(telHref('+90 216 555 01 00')).toBe('tel:+902165550100');
    expect(telHref('112')).toBe('tel:112');
  });
});

describe('money', () => {
  it('formats kuruş as Turkish lira', () => {
    expect(formatTry(125000)).toBe(`1.250,00${NBSP}₺`);
    expect(formatTry(5)).toBe(`0,05${NBSP}₺`);
    expect(formatTry(123456789n)).toBe(`1.234.567,89${NBSP}₺`);
    expect(formatTryWhole(250000)).toBe(`2.500${NBSP}₺`);
  });

  it('parses typed amounts', () => {
    expect(parseTry('1.250,50')).toBe(125050);
    expect(parseTry('1250,5 ₺')).toBe(125050);
    expect(parseTry('12,345')).toBeNull();
    expect(parseTry('abc')).toBeNull();
  });

  it('computes KDV in whole kuruş', () => {
    expect(kdvOf(125000, 1000)).toBe(12500);
    expect(kdvOf(33333, 2000)).toBe(6667);
  });
});

describe('dates in Europe/Istanbul', () => {
  // 21:30 UTC is already the next day in Istanbul (UTC+3).
  const late = new Date('2026-12-02T21:30:00Z');

  it('uses DD.MM.YYYY and 24-hour time', () => {
    expect(formatDate(late)).toBe('03.12.2026');
    expect(formatTime(late)).toBe('00:30');
    expect(formatDateTime('2026-12-02T11:05:00Z')).toBe('02.12.2026 14:05');
    expect(istanbulDateKey(late)).toBe('2026-12-03');
  });

  it('spells out month and weekday in the interface language', () => {
    expect(formatLongDate('2026-12-02T09:00:00Z', 'tr')).toBe('2 Aralık 2026 Çarşamba');
    expect(formatLongDate('2026-12-02T09:00:00Z', 'en')).toBe('Wednesday, 2 December 2026');
    expect(formatLongDate('2026-12-02T09:00:00Z', 'ar')).toMatch(/ديسمبر|كانون/);
  });
});

describe('Turkish text', () => {
  it('folds case and accents the Turkish way', () => {
    expect(foldTr('İSTANBUL')).toBe('istanbul');
    expect(foldTr('IŞIK')).toBe('isik');
    expect(foldTr('  Çocuk   Sağlığı ')).toBe('cocuk sagligi');
    expect(trUpper('istanbul')).toBe('İSTANBUL');
  });

  it('matches searches whatever the case or accents', () => {
    expect(matchesSearch('Prof. Dr. Ayşe Yıldırım', 'ayse yildirim')).toBe(true);
    expect(matchesSearch('Kulak Burun Boğaz', 'BOĞAZ kulak')).toBe(true);
    expect(matchesSearch('Kardiyoloji', 'nöroloji')).toBe(false);
  });

  it('sorts in Turkish alphabetical order', () => {
    const names = ['İrem', 'Çelik', 'Işık', 'Can', 'Hakan', 'Doğan', 'Öztürk', 'Oya'];
    expect(sortTr(names, (n) => n)).toEqual([
      'Can',
      'Çelik',
      'Doğan',
      'Hakan',
      'Işık',
      'İrem',
      'Oya',
      'Öztürk',
    ]);
  });

  it('makes initials with Turkish capitals', () => {
    expect(initialsOf('irem koç')).toBe('İK');
  });
});

describe('locale and roles', () => {
  it('falls back to Turkish when a translation is missing', () => {
    expect(pickText({ tr: 'Göz', en: 'Ophthalmology' }, 'ar')).toBe('Göz');
    expect(pickText({ tr: 'Göz', en: 'Ophthalmology', ar: 'طب العيون' }, 'ar')).toBe('طب العيون');
  });

  it('gives each role only its own permissions', () => {
    expect(can('PATIENT', 'appointment:book:self')).toBe(true);
    expect(can('PATIENT', 'patient:read:any')).toBe(false);
    expect(can('RECEPTIONIST', 'appointment:checkin')).toBe(true);
    expect(can('DOCTOR', 'staff:manage')).toBe(false);
    expect(can('ADMIN', 'analytics:read')).toBe(true);
  });
});
