import { FileText, Moon, Siren, Stethoscope, UserRound } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { pickText } from '@medicare/shared';
import { ROUTES, SECTION_LINKS, sectionHref } from '@/app/navigation';
import { DepartmentIcon } from '@/components/common/DepartmentIcon';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command';
import { resolveTheme, setPreferences, usePreferences } from '@/lib/preferences';
import { useDepartments, useDoctors } from '@/lib/queries';
import { paletteFilter } from '@/lib/palette-filter';
import { setOverlay, useOverlay } from '@/lib/ui-store';

/**
 * Ctrl+K / ⌘K palette. Filtering is Turkish-aware: "kulak" finds "KBB",
 * "isik" finds "IŞIK", and the search runs over every language's name.
 */
export function CommandPalette() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lang, theme } = usePreferences();
  const [open, setOpen] = useOverlay('palette');
  const departments = useDepartments();
  const doctors = useDoctors();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const go = (href: string) => {
    setOpen(false);
    void navigate(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title={t('palette.title')}
      description={t('palette.description')}
      filter={paletteFilter}
    >
      <CommandInput placeholder={t('palette.placeholder')} />
      <CommandList>
        <CommandEmpty>{t('palette.empty')}</CommandEmpty>
        <CommandGroup heading={t('palette.groups.pages')}>
          {SECTION_LINKS.map((link) => (
            <CommandItem
              key={link.id}
              value={`page-${link.id}`}
              keywords={[t(link.label)]}
              onSelect={() => go(sectionHref(link.id))}
            >
              <FileText aria-hidden="true" />
              {t(link.label)}
            </CommandItem>
          ))}
          <CommandItem
            value="page-book"
            keywords={[t('nav.book')]}
            onSelect={() => go(ROUTES.booking)}
          >
            <FileText aria-hidden="true" />
            {t('nav.book')}
          </CommandItem>
          <CommandItem
            value="page-design"
            keywords={[t('nav.design')]}
            onSelect={() => go(ROUTES.design)}
          >
            <FileText aria-hidden="true" />
            {t('nav.design')}
          </CommandItem>
        </CommandGroup>
        {departments.data ? (
          <CommandGroup heading={t('palette.groups.departments')}>
            {departments.data.map((d) => (
              <CommandItem
                key={d.code}
                value={`dept-${d.slug}`}
                keywords={[d.name.tr, d.name.en, d.name.ar ?? '', d.description[lang] ?? '']}
                onSelect={() =>
                  go(
                    d.isEmergency
                      ? sectionHref('poliklinikler')
                      : `${ROUTES.booking}?bolum=${d.slug}`,
                  )
                }
              >
                <DepartmentIcon name={d.icon} />
                {pickText(d.name, lang)}
              </CommandItem>
            ))}
          </CommandGroup>
        ) : null}
        {doctors.data ? (
          <CommandGroup heading={t('palette.groups.doctors')}>
            {doctors.data.map((d) => (
              <CommandItem
                key={d.id}
                value={`doctor-${d.id}`}
                keywords={[
                  `${d.firstName} ${d.lastName}`,
                  d.department.name.tr,
                  pickText(d.department.name, lang),
                  pickText(d.specialty, lang),
                ]}
                onSelect={() => go(`${ROUTES.booking}?doktor=${d.id}`)}
              >
                <UserRound aria-hidden="true" />
                <span>
                  {t(`doctors.titles.${d.title}`)} {d.firstName} {d.lastName}
                </span>
                <CommandShortcut className="tracking-normal">
                  {pickText(d.department.name, lang)}
                </CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        ) : null}
        <CommandGroup heading={t('palette.groups.actions')}>
          <CommandItem
            value="action-theme"
            keywords={[t('palette.actions.toggleTheme'), t('prefs.theme')]}
            onSelect={() =>
              setPreferences({ theme: resolveTheme(theme) === 'dark' ? 'light' : 'dark' })
            }
          >
            <Moon aria-hidden="true" />
            {t('palette.actions.toggleTheme')}
          </CommandItem>
          <CommandItem
            value="action-112"
            keywords={[t('palette.actions.call112'), '112']}
            onSelect={() => {
              window.location.href = 'tel:112';
            }}
          >
            <Siren aria-hidden="true" className="text-danger" />
            {t('palette.actions.call112')}
          </CommandItem>
          <CommandItem
            value="action-assistant"
            keywords={[t('assistant.open')]}
            onSelect={() => {
              setOpen(false);
              setOverlay('assistant', true);
            }}
          >
            <Stethoscope aria-hidden="true" />
            {t('polyclinics.askAssistant')}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
