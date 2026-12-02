import { CalendarCheck, Menu, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES, SECTION_LINKS, sectionHref } from '@/app/navigation';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { setOverlay } from '@/lib/ui-store';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/** Sticky header that turns frosted once the page scrolls. */
export function SiteHeader() {
  const { t } = useTranslation();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled
          ? 'border-border/70 bg-background/92 shadow-soft backdrop-blur-xl'
          : 'border-transparent bg-background/0',
      )}
    >
      <div className="container-page flex h-16 items-center gap-3 lg:h-[72px]">
        <Link to={ROUTES.home} className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={t('nav.label')} className="ms-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            {SECTION_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to={sectionHref(link.id)}
                  className="rounded-lg px-3 py-2 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 px-2.5 text-muted-foreground"
            onClick={() => setOverlay('palette', true)}
            aria-label={`${t('palette.open')} ${t('palette.shortcut')}`}
          >
            <Search className="size-4" aria-hidden="true" />
            <kbd className="hidden rounded-md border bg-muted px-1.5 py-0.5 font-sans text-[12px] font-semibold text-muted-foreground xl:inline">
              {t('palette.shortcut')}
            </kbd>
          </Button>
          <LanguageSwitcher />
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link to={ROUTES.login}>{t('nav.login')}</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link to={ROUTES.booking}>
              <CalendarCheck className="size-4" aria-hidden="true" />
              {t('nav.book')}
            </Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label={t('common.openMenu')}
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="end" className="w-[min(88vw,22rem)] gap-0 p-0">
              <SheetHeader className="border-b p-5">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">{t('nav.label')}</SheetDescription>
              </SheetHeader>
              <nav aria-label={t('nav.label')} className="flex flex-col gap-1 p-3">
                {SECTION_LINKS.map((link) => (
                  <Link
                    key={link.id}
                    to={sectionHref(link.id)}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-semibold hover:bg-accent"
                  >
                    {t(link.label)}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 border-t p-5">
                <Button asChild size="lg">
                  <Link to={ROUTES.booking} onClick={() => setMenuOpen(false)}>
                    <CalendarCheck className="size-4" aria-hidden="true" />
                    {t('nav.book')}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to={ROUTES.login} onClick={() => setMenuOpen(false)}>
                    {t('nav.login')}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
