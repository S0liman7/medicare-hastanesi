/**
 * T.C. Kimlik No (and Yabancı Kimlik No, which starts with 99) validation.
 *
 * Official rules for an 11-digit number d1..d11:
 *   1. d1 is not 0
 *   2. d10 = ((d1 + d3 + d5 + d7 + d9) × 7 − (d2 + d4 + d6 + d8)) mod 10
 *   3. d11 = (d1 + d2 + ... + d10) mod 10
 */
export function isValidTckn(value: string): boolean {
  if (!/^[1-9]\d{10}$/.test(value)) return false;
  const d = [...value].map(Number);
  const odd = d[0]! + d[2]! + d[4]! + d[6]! + d[8]!;
  const even = d[1]! + d[3]! + d[5]! + d[7]!;
  const tenth = (((odd * 7 - even) % 10) + 10) % 10;
  const eleventh = d.slice(0, 10).reduce((sum, digit) => sum + digit, 0) % 10;
  return d[9] === tenth && d[10] === eleventh;
}

/** Yabancı Kimlik No: same checksum, starts with 99. */
export function isYkn(value: string): boolean {
  return value.startsWith('99') && isValidTckn(value);
}

/** Shows the first 3 and last 2 digits: "123******45". */
export function maskTckn(value: string): string {
  if (value.length !== 11) return '*'.repeat(value.length);
  return `${value.slice(0, 3)}******${value.slice(-2)}`;
}

/**
 * Builds a valid number from 9 leading digits (first digit 1–9).
 * For seed data and tests only; real numbers come from the person.
 */
export function completeTckn(firstNine: string): string {
  if (!/^[1-9]\d{8}$/.test(firstNine)) throw new Error('Need 9 digits, the first one 1–9');
  const d = [...firstNine].map(Number);
  const odd = d[0]! + d[2]! + d[4]! + d[6]! + d[8]!;
  const even = d[1]! + d[3]! + d[5]! + d[7]!;
  const tenth = (((odd * 7 - even) % 10) + 10) % 10;
  const eleventh = (d.reduce((sum, digit) => sum + digit, 0) + tenth) % 10;
  return `${firstNine}${tenth}${eleventh}`;
}
