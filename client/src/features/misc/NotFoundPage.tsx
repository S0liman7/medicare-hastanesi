import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES } from '@/app/navigation';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <section className="container-page flex min-h-[60svh] flex-col items-center justify-center gap-4 py-16 text-center">
      <p className="text-7xl font-black tracking-tight text-primary-strong" aria-hidden="true">
        404
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight">{t('notFound.title')}</h1>
      <p className="max-w-md text-[17px] text-muted-foreground">{t('notFound.body')}</p>
      <Button asChild size="lg">
        <Link to={ROUTES.home}>{t('notFound.home')}</Link>
      </Button>
    </section>
  );
}
