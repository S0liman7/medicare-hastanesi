import { BedDouble, Building2, CalendarCheck, HeartPulse, type LucideIcon } from 'lucide-react';
import type { ParseKeys } from 'i18next';
import { useTranslation } from 'react-i18next';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { Skeleton } from '@/components/ui/skeleton';
import { useHospital } from '@/lib/queries';

interface Stat {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: ParseKeys;
}

/** Four animated counters, overlapping the bottom edge of the hero. */
export function StatsBand() {
  const { t } = useTranslation();
  const hospital = useHospital();
  const stats = hospital.data?.stats;
  const list: Stat[] = stats
    ? [
        {
          icon: HeartPulse,
          value: new Date().getFullYear() - stats.foundedYear,
          label: 'stats.years',
        },
        { icon: Building2, value: stats.polyclinics, label: 'stats.polyclinics' },
        { icon: CalendarCheck, value: stats.annualVisits, suffix: '+', label: 'stats.visits' },
        { icon: BedDouble, value: stats.beds, label: 'stats.beds' },
      ]
    : [];

  return (
    <section aria-labelledby="stats-title" className="relative z-10 -mt-12">
      <h2 id="stats-title" className="sr-only">
        {t('stats.label')}
      </h2>
      <div className="container-page">
        <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border bg-card shadow-soft lg:grid-cols-4">
          {(list.length ? list : Array.from({ length: 4 }, () => null)).map((stat, i) => (
            <li
              key={stat?.label ?? i}
              className="flex items-center gap-4 border-border p-5 sm:p-7 lg:[&:not(:last-child)]:border-e [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-e"
            >
              {stat ? (
                <>
                  <span className="hidden size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground sm:flex">
                    <stat.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-[15px] text-muted-foreground">{t(stat.label)}</p>
                  </div>
                </>
              ) : (
                <div className="flex w-full flex-col gap-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
