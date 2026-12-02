import { Phone, Siren } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatTrPhone, telHref } from '@medicare/shared';

const CALL_CENTER = '+902165550100';

/** Thin strip above the header: 112 is one tap away on every page. */
export function EmergencyBar() {
  const { t } = useTranslation();
  return (
    <div className="bg-navy text-white">
      <div className="container-page flex min-h-10 items-center justify-between gap-3 py-1.5 text-[13px]">
        <p className="flex items-center gap-2 font-medium">
          <Siren className="size-4 shrink-0 text-red-300" aria-hidden="true" />
          <span>{t('emergency.bar')}</span>
        </p>
        <div className="flex items-center gap-4">
          <a
            href={telHref(CALL_CENTER)}
            className="hidden items-center gap-1.5 text-white/85 hover:text-white sm:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            <span>{t('emergency.callCenter')}:</span>
            <span dir="ltr" className="tabular-nums">
              {formatTrPhone(CALL_CENTER)}
            </span>
          </a>
          <a
            href="tel:112"
            className="rounded-full bg-emergency px-3 py-1 font-bold text-white shadow-sm hover:brightness-110"
          >
            {t('emergency.call')}
          </a>
        </div>
      </div>
    </div>
  );
}
