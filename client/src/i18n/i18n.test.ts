import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import ar from './locales/ar.json';
import en from './locales/en.json';
import tr from './locales/tr.json';

/** Flattens nested messages to "a.b.c" keys. Arrays count as one key. */
function flatten(value: unknown, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>();
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      for (const [k, v] of flatten(child, prefix ? `${prefix}.${key}` : key)) out.set(k, v);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

const PLURAL = /_(zero|one|two|few|many|other)$/;
const baseKeys = (map: Map<string, unknown>) =>
  new Set([...map.keys()].map((k) => k.replace(PLURAL, '')));
const files = { tr: flatten(tr), en: flatten(en), ar: flatten(ar) };

describe('translations', () => {
  it('have the same keys in Turkish, English and Arabic', () => {
    const trKeys = baseKeys(files.tr);
    for (const lang of ['en', 'ar'] as const) {
      const keys = baseKeys(files[lang]);
      expect(
        [...trKeys].filter((k) => !keys.has(k)),
        `missing in ${lang}`,
      ).toEqual([]);
      expect(
        [...keys].filter((k) => !trKeys.has(k)),
        `extra in ${lang}`,
      ).toEqual([]);
    }
  });

  it('have no empty strings', () => {
    const empty = Object.entries(files).flatMap(([lang, map]) =>
      [...map].filter(([, v]) => v === '').map(([k]) => `${lang}:${k}`),
    );
    expect(empty).toEqual([]);
  });

  it('use the same interpolation variables in every language', () => {
    const vars = (text: unknown) =>
      new Set(
        String(text)
          .match(/\{\{\s*\w+/g)
          ?.map((v) => v.replace(/\{\{\s*/, '')) ?? [],
      );
    const mismatches: string[] = [];
    for (const [key, trValue] of files.tr) {
      for (const lang of ['en', 'ar'] as const) {
        const base = key.replace(PLURAL, '');
        const other = files[lang].get(key) ?? files[lang].get(`${base}_other`);
        if (other === undefined) continue;
        for (const v of vars(trValue)) {
          if (v === 'count') continue; // Arabic one/two forms spell the number out
          if (!vars(other).has(v)) mismatches.push(`${lang}:${key} {{${v}}}`);
        }
      }
    }
    expect(mismatches).toEqual([]);
  });

  it('give arrays the same length in every language', () => {
    const different = [...files.tr]
      .filter(([, v]) => Array.isArray(v))
      .filter(([k, v]) =>
        (['en', 'ar'] as const).some(
          (lang) =>
            (files[lang].get(k) as unknown[] | undefined)?.length !== (v as unknown[]).length,
        ),
      )
      .map(([k]) => k);
    expect(different).toEqual([]);
  });

  it('give Arabic all six plural forms wherever Turkish has plurals', () => {
    const missing: string[] = [];
    for (const key of files.tr.keys()) {
      if (!key.endsWith('_other')) continue;
      const base = key.replace(PLURAL, '');
      for (const form of ['zero', 'one', 'two', 'few', 'many', 'other']) {
        if (!files.ar.has(`${base}_${form}`)) missing.push(`${base}_${form}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('contain the exact safety texts from the spec', () => {
    expect(files.tr.get('emergency.banner')).toBe("Acil durumda hemen 112'yi arayın");
    expect(files.tr.get('assistant.disclaimer')).toBe(
      'MediAsistan bir yardımcıdır, doktor değildir.',
    );
    expect(files.tr.get('assistant.chips')).toEqual([
      'Randevu al',
      'Sonuçlarım',
      'Hangi bölüme gitmeliyim?',
      'Ulaşım',
    ]);
  });
});

/**
 * RTL rule: layout uses logical classes (ms/me/ps/pe/start/end/text-start), never
 * physical left/right ones, so Arabic mirrors correctly. Centering with left-[50%]
 * plus translate is symmetric and allowed.
 */
describe('RTL-safe styling', () => {
  const SRC = join(__dirname, '..');
  const PHYSICAL =
    /(?<![\w-])-?(?:ml|mr|pl|pr|right|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|border-l|border-r)-[\w[\]./%-]+|(?<![\w-])-?left-(?!\[50%\])[\w[\]./%-]+|(?<![\w-])(?:text-left|text-right|float-left|float-right|border-l|border-r)(?![\w-])/g;

  function tsxFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) return tsxFiles(path);
      return name.endsWith('.tsx') ? [path] : [];
    });
  }

  it('has no physical left/right utility classes', () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(SRC)) {
      const text = readFileSync(file, 'utf8');
      for (const match of text.matchAll(/(["'`])((?:(?!\1).)*)\1/g)) {
        const value = match[2] ?? '';
        if (!/\s|^[\w:-]+$/.test(value)) continue;
        const found = value.match(PHYSICAL);
        if (found) offenders.push(`${relative(SRC, file)}: ${found.join(', ')}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
