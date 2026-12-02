import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

/** Brand mark: teal tile with a navy medical cross and a mint pulse dot. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <rect width="64" height="64" rx="16" fill="#0EA5A4" />
      <path d="M26 14h12v12h12v12H38v12H26V38H14V26h12z" fill="#0B1F3A" />
      <circle cx="48" cy="16" r="5" fill="#5EEAD4" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const { t } = useTranslation();
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-lg font-extrabold tracking-tight',
            inverted ? 'text-white' : 'text-foreground',
          )}
        >
          MediCare
        </span>
        <span
          className={cn(
            'mt-0.5 text-[13px] font-medium',
            inverted ? 'text-white/75' : 'text-muted-foreground',
          )}
        >
          {t('brand.tagline')}
        </span>
      </span>
    </span>
  );
}
