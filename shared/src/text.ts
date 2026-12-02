/**
 * Turkish-aware text helpers.
 *
 * JavaScript's default toLowerCase maps "I" to "i" and "İ" to "i̇", which is wrong
 * for Turkish (I → ı, İ → i). Every case change and every search goes through these.
 */

export const trLower = (value: string) => value.toLocaleLowerCase('tr-TR');
export const trUpper = (value: string) => value.toLocaleUpperCase('tr-TR');

/**
 * Search key: Turkish lower case, then dotless ı → i and accents removed, so
 * "IŞIK", "Işık" and "isik" all match. This is what the searchKey columns store.
 */
export function foldTr(value: string): string {
  return trLower(value)
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** True when every word of the query appears in the text (order free). */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = foldTr(text);
  return foldTr(query)
    .split(' ')
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

const collator = new Intl.Collator('tr', { sensitivity: 'base', numeric: true });

/** Turkish alphabetical order: C < Ç < D, H < I < İ < J, O < Ö, S < Ş, U < Ü. */
export const compareTr = (a: string, b: string) => collator.compare(a, b);

export function sortTr<T>(items: readonly T[], key: (item: T) => string): T[] {
  return [...items].sort((a, b) => compareTr(key(a), key(b)));
}

/** "ayşe yıldırım" → "AY" style initials, Turkish upper case. */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => trUpper(part[0] ?? ''))
    .join('');
}
