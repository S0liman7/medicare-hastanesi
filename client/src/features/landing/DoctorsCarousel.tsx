import { CalendarCheck, ChevronLeft, ChevronRight, Languages } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { pickText, type PublicDoctor } from '@medicare/shared';
import { ROUTES } from '@/app/navigation';
import { DepartmentIcon } from '@/components/common/DepartmentIcon';
import { DoctorAvatar } from '@/components/common/DoctorAvatar';
import { QueryError } from '@/components/common/QueryError';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { usePreferences } from '@/lib/preferences';
import { useDoctors } from '@/lib/queries';

type LanguageCode = 'tr' | 'en' | 'ar' | 'de';
const isLanguageCode = (code: string): code is LanguageCode =>
  ['tr', 'en', 'ar', 'de'].includes(code);

function DoctorCard({ doctor }: { doctor: PublicDoctor }) {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  const fullName = `${doctor.firstName} ${doctor.lastName}`;
  return (
    <article className="lift flex h-full flex-col rounded-3xl border bg-card p-6 shadow-soft">
      <div className="flex items-start gap-4">
        <DoctorAvatar id={doctor.id} name={fullName} />
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-primary-strong">
            {t(`doctors.titles.${doctor.title}`)}
          </p>
          <h3 className="text-lg leading-snug font-bold">{fullName}</h3>
        </div>
      </div>
      <p className="mt-5 flex items-center gap-2 text-[15px] font-semibold">
        <DepartmentIcon name={doctor.department.icon} className="size-4 text-primary-strong" />
        {pickText(doctor.department.name, lang)}
      </p>
      <p className="mt-1 text-[15px] text-muted-foreground">{pickText(doctor.specialty, lang)}</p>
      <p className="mt-1 text-[13px] text-muted-foreground">
        {t('doctors.experience', { count: doctor.experienceYears })}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Languages className="size-4 text-muted-foreground" aria-label={t('doctors.speaks')} />
        {doctor.languages.filter(isLanguageCode).map((code) => (
          <span key={code} className="rounded-full bg-muted px-2.5 py-0.5 text-[13px] font-medium">
            {t(`doctors.languageNames.${code}`)}
          </span>
        ))}
      </div>
      <Button asChild variant="secondary" className="mt-6 rounded-xl">
        <Link
          to={`${ROUTES.booking}?doktor=${doctor.id}`}
          aria-label={`${fullName}: ${t('doctors.book')}`}
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          {t('doctors.book')}
        </Link>
      </Button>
    </article>
  );
}

/**
 * Native scroll-snap carousel: swipe, trackpad, keyboard (arrows when focused)
 * and the previous/next buttons. Works the same in RTL, where "next" moves left.
 */
export function DoctorsCarousel() {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  const doctors = useDoctors();
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const rtl = lang === 'ar';

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const offset = Math.abs(el.scrollLeft);
    setEdges({ atStart: offset < 8, atEnd: offset + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges, doctors.data, lang]);

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const distance = (card.getBoundingClientRect().width + 16) * direction * (rtl ? -1 : 1);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: distance, behavior: reduced ? 'auto' : 'smooth' });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const forward = event.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
    step(forward ? 1 : -1);
  };

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <section id="doktorlar" aria-labelledby="doctors-title" className="bg-muted py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          id="doctors-title"
          title={t('doctors.title')}
          subtitle={t('doctors.subtitle')}
          action={
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-full"
                onClick={() => step(-1)}
                disabled={edges.atStart}
                aria-label={t('common.previous')}
              >
                <PrevIcon className="size-5" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-full"
                onClick={() => step(1)}
                disabled={edges.atEnd}
                aria-label={t('common.next')}
              >
                <NextIcon className="size-5" aria-hidden="true" />
              </Button>
            </div>
          }
        />
        {doctors.isError ? (
          <QueryError onRetry={() => void doctors.refetch()} />
        ) : (
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- scrollable region: arrow keys page through the cards
          <ul
            ref={trackRef}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable regions must be keyboard-focusable (axe scrollable-region-focusable)
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-label={t('doctors.title')}
            className="-mx-2 flex snap-x snap-mandatory [scrollbar-width:thin] gap-4 overflow-x-auto scroll-smooth px-2 pt-2 pb-6"
          >
            {doctors.isPending
              ? Array.from({ length: 4 }, (_, i) => (
                  <li key={i} className="w-[min(300px,82vw)] shrink-0">
                    <Skeleton className="h-80 rounded-3xl" />
                  </li>
                ))
              : doctors.data.map((doctor) => (
                  <li key={doctor.id} className="w-[min(300px,82vw)] shrink-0 snap-start">
                    <DoctorCard doctor={doctor} />
                  </li>
                ))}
          </ul>
        )}
      </div>
    </section>
  );
}
