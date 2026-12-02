import { ArrowRight, Bot, MapPin, Phone, UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { pickText, type PublicDepartment } from '@medicare/shared';
import { ROUTES } from '@/app/navigation';
import { DepartmentIcon } from '@/components/common/DepartmentIcon';
import { QueryError } from '@/components/common/QueryError';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { usePreferences } from '@/lib/preferences';
import { useDepartments } from '@/lib/queries';
import { setOverlay } from '@/lib/ui-store';

function PolyclinicCard({ department }: { department: PublicDepartment }) {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  const name = pickText(department.name, lang);
  return (
    <article className="lift group relative flex h-full flex-col rounded-3xl border bg-card p-6 shadow-soft">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <DepartmentIcon name={department.icon} className="size-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold">{name}</h3>
      <p className="mt-2 flex-1 text-[15px] text-muted-foreground">
        {pickText(department.description, lang)}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <UserRound className="size-3.5" aria-hidden="true" />
          {t('polyclinics.doctorCount', { count: department.doctorCount })}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin className="size-3.5" aria-hidden="true" />
          {pickText(department.location, lang)}
        </span>
      </div>
      <Link
        to={`${ROUTES.booking}?bolum=${department.slug}`}
        className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary-strong after:absolute after:inset-0 after:rounded-3xl hover:underline"
        aria-label={`${name}: ${t('polyclinics.book')}`}
      >
        {t('polyclinics.book')}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}

function EmergencyCard({ department }: { department: PublicDepartment }) {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  return (
    <article className="flex flex-col gap-5 rounded-3xl bg-navy p-6 text-white shadow-soft sm:flex-row sm:items-center sm:p-8">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-emergency">
        <DepartmentIcon name={department.icon} className="size-7" />
      </span>
      <div className="flex-1">
        <h3 className="flex flex-wrap items-center gap-3 text-xl font-bold">
          {pickText(department.name, lang)}
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[13px] font-bold">
            {t('polyclinics.emergencyBadge')}
          </span>
        </h3>
        <p className="mt-1.5 text-[15px] text-white/85">{pickText(department.description, lang)}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-white/75">
          <MapPin className="size-3.5" aria-hidden="true" />
          {pickText(department.location, lang)}
        </p>
      </div>
      <a
        href="tel:112"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emergency px-6 font-extrabold text-white hover:brightness-110"
      >
        <Phone className="size-4" aria-hidden="true" />
        {t('polyclinics.emergencyAction')}
      </a>
    </article>
  );
}

export function PolyclinicsSection() {
  const { t } = useTranslation();
  const departments = useDepartments();
  const polyclinics = departments.data?.filter((d) => d.isPolyclinic) ?? [];
  const emergency = departments.data?.find((d) => d.isEmergency);

  return (
    <section id="poliklinikler" aria-labelledby="polyclinics-title" className="py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          id="polyclinics-title"
          title={t('polyclinics.title')}
          subtitle={t('polyclinics.subtitle')}
          action={
            <Button
              variant="outline"
              onClick={() => setOverlay('assistant', true)}
              className="rounded-xl"
            >
              <Bot className="size-4" aria-hidden="true" />
              {t('polyclinics.askAssistant')}
            </Button>
          }
        />
        {departments.isError ? (
          <QueryError onRetry={() => void departments.refetch()} />
        ) : (
          <>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {departments.isPending
                ? Array.from({ length: 9 }, (_, i) => (
                    <li key={i}>
                      <Skeleton className="h-64 rounded-3xl" />
                    </li>
                  ))
                : polyclinics.map((department, i) => (
                    <li key={department.code}>
                      <Reveal delay={(i % 3) * 0.06} className="h-full">
                        <PolyclinicCard department={department} />
                      </Reveal>
                    </li>
                  ))}
            </ul>
            {emergency ? (
              <div className="mt-4">
                <EmergencyCard department={emergency} />
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
