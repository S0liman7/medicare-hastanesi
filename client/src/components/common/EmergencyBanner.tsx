import { Phone, Siren } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

/**
 * The red 112 banner. MediAsistan shows it (and stops the normal flow) when a
 * message mentions emergency signs; the design page shows it as a sample.
 */
export function EmergencyBanner({
  className,
  live = true,
}: {
  className?: string;
  live?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div
      role={live ? 'alert' : undefined}
      className={cn(
        'flex flex-col gap-3 rounded-2xl bg-emergency p-4 text-white shadow-lift sm:flex-row sm:items-center',
        className,
      )}
    >
      <Siren className="size-7 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        <p className="text-base font-extrabold">{t('emergency.banner')}</p>
        <p className="mt-0.5 text-sm text-white">{t('emergency.bannerBody')}</p>
      </div>
      <a
        href="tel:112"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 font-extrabold text-emergency hover:bg-white/90"
      >
        <Phone className="size-4" aria-hidden="true" />
        {t('emergency.call')}
      </a>
    </div>
  );
}
