import { useTranslation } from 'react-i18next';
import { InsurerLogo } from '@/components/common/InsurerLogo';
import { QueryError } from '@/components/common/QueryError';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Skeleton } from '@/components/ui/skeleton';
import { useInsurers } from '@/lib/queries';

/** Contracted insurers: SGK first, then private and supplementary insurers. */
export function InsurersStrip() {
  const { t } = useTranslation();
  const insurers = useInsurers();
  return (
    <section
      id="kurumlar"
      aria-labelledby="insurers-title"
      className="border-y bg-card py-16 lg:py-20"
    >
      <div className="container-page">
        <SectionHeading
          id="insurers-title"
          title={t('insurers.title')}
          subtitle={t('insurers.subtitle')}
        />
        {insurers.isError ? (
          <QueryError onRetry={() => void insurers.refetch()} />
        ) : (
          <ul className="flex flex-wrap gap-3">
            {insurers.isPending
              ? Array.from({ length: 7 }, (_, i) => (
                  <li key={i}>
                    <Skeleton className="h-[68px] w-56 rounded-2xl" />
                  </li>
                ))
              : insurers.data.map((insurer) => (
                  <li
                    key={insurer.code}
                    className="lift flex min-w-56 flex-1 items-center gap-3 rounded-2xl border bg-background p-3 pe-5 sm:flex-none"
                  >
                    <InsurerLogo insurer={insurer} />
                    <span>
                      <span className="block font-bold">{insurer.name}</span>
                      <span className="block text-[13px] text-muted-foreground">
                        {t(`insurers.types.${insurer.type}`)}
                      </span>
                    </span>
                  </li>
                ))}
          </ul>
        )}
        <p className="mt-5 text-[13px] text-muted-foreground">{t('insurers.note')}</p>
      </div>
    </section>
  );
}
