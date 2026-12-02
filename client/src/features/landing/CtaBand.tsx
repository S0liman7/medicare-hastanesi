import { Bot, CalendarCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES } from '@/app/navigation';
import { Button } from '@/components/ui/button';
import { setOverlay } from '@/lib/ui-store';

/** Closing call to action: book, or ask MediAsistan. */
export function CtaBand() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="cta-title" className="py-20 lg:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-90"
            style={{
              background:
                'radial-gradient(30rem 20rem at 85% 10%, rgb(14 165 164 / 0.45), transparent 70%), radial-gradient(26rem 18rem at 10% 110%, rgb(94 234 212 / 0.25), transparent 70%)',
            }}
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="cta-title"
                className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
              >
                {t('cta.title')}
              </h2>
              <p className="mt-3 text-[17px] text-white/80">{t('cta.subtitle')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-xl px-6 text-base">
                <Link to={ROUTES.booking}>
                  <CalendarCheck className="size-5" aria-hidden="true" />
                  {t('cta.book')}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-xl border-white/30 bg-white/5 px-6 text-base text-white hover:bg-white/15 hover:text-white"
                onClick={() => setOverlay('assistant', true)}
              >
                <Bot className="size-5" aria-hidden="true" />
                {t('cta.assistant')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
