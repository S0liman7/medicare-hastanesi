import { CalendarClock, FileText, LogIn, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES } from '@/app/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Kind = 'login' | 'booking' | 'legal';

const ICONS: Record<Kind, LucideIcon> = { login: LogIn, booking: CalendarClock, legal: FileText };

/** Honest stand-in for routes that later phases build. */
export function PlaceholderPage({ kind, phase }: { kind: Kind; phase: number }) {
  const { t } = useTranslation();
  const Icon = ICONS[kind];
  return (
    <section className="mesh" aria-labelledby="placeholder-title">
      <div className="container-page flex min-h-[60svh] items-center justify-center py-16">
        <div className="glass flex max-w-lg flex-col items-center gap-4 rounded-3xl p-8 text-center shadow-soft sm:p-10">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Icon className="size-7" aria-hidden="true" />
          </span>
          <Badge variant="secondary">{t('common.comingInPhase', { phase })}</Badge>
          <h1 id="placeholder-title" className="text-3xl font-extrabold tracking-tight">
            {t(`placeholder.${kind}.title`)}
          </h1>
          <p className="text-[17px] text-muted-foreground">{t(`placeholder.${kind}.body`)}</p>
          <Button asChild variant="outline" size="lg">
            <Link to={ROUTES.home}>{t('placeholder.back')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
