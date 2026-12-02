/**
 * Turkish phone numbers. Stored as E.164 (+905321234567), shown as
 * "+90 532 123 45 67". Mobile numbers start with 5 after the country code.
 */

/** Digits of the 10-digit national number, or null when the input cannot be one. */
function nationalDigits(input: string): string | null {
  let digits = input.replace(/[\s().-]/g, '');
  if (digits.startsWith('+90')) digits = digits.slice(3);
  else if (digits.startsWith('0090')) digits = digits.slice(4);
  else if (digits.startsWith('90') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  return /^\d{10}$/.test(digits) ? digits : null;
}

/** "0532 123 45 67" → "+905321234567"; null unless it is a Turkish mobile number. */
export function normalizeTrMobile(input: string): string | null {
  const digits = nationalDigits(input);
  return digits && digits.startsWith('5') ? `+90${digits}` : null;
}

export function isValidTrMobile(input: string): boolean {
  return normalizeTrMobile(input) !== null;
}

/** "+905321234567" → "+90 532 123 45 67" (works for landlines too). */
export function formatTrPhone(input: string): string {
  const d = nationalDigits(input);
  if (!d) return input;
  return `+90 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

/** "+90 532 *** ** 67", for OTP screens and logs. */
export function maskPhone(input: string): string {
  const d = nationalDigits(input);
  if (!d) return '***';
  return `+90 ${d.slice(0, 3)} *** ** ${d.slice(8)}`;
}

/** tel: link target, e.g. "tel:+902165550100" or "tel:112". */
export function telHref(input: string): string {
  const d = nationalDigits(input);
  return d ? `tel:+90${d}` : `tel:${input.replace(/[^\d+]/g, '')}`;
}
