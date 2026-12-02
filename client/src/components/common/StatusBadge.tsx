import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export type AppointmentStatus =
  'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

const STYLES: Record<AppointmentStatus, string> = {
  PENDING: 'bg-warning-soft text-warning-strong',
  CONFIRMED: 'bg-accent text-accent-foreground',
  CHECKED_IN: 'bg-secondary text-secondary-foreground',
  COMPLETED: 'bg-success-soft text-success-strong',
  CANCELLED: 'bg-danger-soft text-danger-strong',
  NO_SHOW: 'bg-muted text-muted-foreground',
};

const DOTS: Record<AppointmentStatus, string> = {
  PENDING: 'bg-warning',
  CONFIRMED: 'bg-primary',
  CHECKED_IN: 'bg-foreground/60',
  COMPLETED: 'bg-success',
  CANCELLED: 'bg-danger',
  NO_SHOW: 'bg-muted-foreground',
};

/** Appointment status: Beklemede / Onaylandı / Tamamlandı / İptal (+ check-in, no-show). */
export function StatusBadge({
  status,
  className,
}: {
  status: AppointmentStatus;
  className?: string;
}) {
  const { t } = useTranslation();
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold',
        STYLES[status],
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', DOTS[status])} aria-hidden="true" />
      {t(`status.${status}`)}
    </span>
  );
}
