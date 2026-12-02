/**
 * Turkish Lira. Amounts are integer kuruş everywhere (1.250,00 ₺ = 125000),
 * so no floating-point rounding can creep into invoices.
 *
 * The spec asks for the Turkish format in every interface language, so an
 * English or Arabic invoice still reads "1.250,00 ₺" like the legal e-Fatura.
 */
const NBSP = ' ';

const amountFormat = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const wholeFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });

/** 125000 → "1.250,00 ₺" (a no-break space keeps the sign with the number). */
export function formatTry(kurus: number | bigint): string {
  const value = typeof kurus === 'bigint' ? Number(kurus) / 100 : kurus / 100;
  return `${amountFormat.format(value)}${NBSP}₺`;
}

/** 125000 → "1.250 ₺", for prices that are always whole lira. */
export function formatTryWhole(kurus: number): string {
  return `${wholeFormat.format(Math.round(kurus / 100))}${NBSP}₺`;
}

/** Plain numbers in the Turkish format: 120000 → "120.000". */
export function formatNumberTr(value: number): string {
  return wholeFormat.format(value);
}

/** "1.250,50" or "1250,5" → 125050 kuruş; null when it is not an amount. */
export function parseTry(input: string): number | null {
  const cleaned = input.replace(/[\s₺]/g, '').replace(/\./g, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const [lira, frac = ''] = cleaned.split('.');
  return Number(lira) * 100 + Number(frac.padEnd(2, '0'));
}

/** KDV on a net amount: rate in basis points (1000 = %10), rounded half up to whole kuruş. */
export function kdvOf(netKurus: number, rateBp: number): number {
  return Math.round((netKurus * rateBp) / 10_000);
}
