import { matchesSearch } from '@medicare/shared';

/** cmdk filter: 1 when every query word appears (Turkish-folded) in the value or keywords. */
export function paletteFilter(value: string, search: string, keywords?: string[]): number {
  return matchesSearch([value, ...(keywords ?? [])].join(' '), search) ? 1 : 0;
}
