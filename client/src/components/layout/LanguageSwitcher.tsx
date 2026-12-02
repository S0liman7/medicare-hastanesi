import { Check, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LOCALES, type Locale } from '@medicare/shared';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { setPreferences, usePreferences } from '@/lib/preferences';

const SHORT: Record<Locale, string> = { tr: 'TR', en: 'EN', ar: 'AR' };

/** TR / EN / AR. Arabic flips the whole layout to right-to-left. */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 px-2.5"
          aria-label={`${t('prefs.language')}: ${SHORT[lang]}`}
        >
          <Languages className="size-4" aria-hidden="true" />
          <span className="text-[13px] font-bold">{SHORT[lang]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuLabel>{t('prefs.language')}</DropdownMenuLabel>
        {LOCALES.map((locale) => (
          <DropdownMenuItem
            key={locale}
            lang={locale}
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
            onSelect={() => setPreferences({ lang: locale })}
            className="justify-between"
          >
            <span>{t(`prefs.languages.${locale}`)}</span>
            {locale === lang ? <Check className="size-4" aria-hidden="true" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
