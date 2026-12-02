import { Bot, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatTrPhone, telHref } from '@medicare/shared';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/lib/queries';
import { setOverlay } from '@/lib/ui-store';

/** FAQ accordion beside a contact card (call centre + MediAsistan). */
export function FaqSection() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true });
  const phone = useHospital().data?.phones.callCenter ?? '+902165550100';

  return (
    <section id="sss" aria-labelledby="faq-title" className="py-16 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <div>
            <h2
              id="faq-title"
              className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl"
            >
              {t('faq.title')}
            </h2>
            <p className="mt-3 text-[17px] text-muted-foreground">{t('faq.subtitle')}</p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl bg-navy p-6 text-white">
            <p className="text-sm text-white/75">{t('emergency.callCenter')}</p>
            <a
              href={telHref(phone)}
              className="text-2xl font-extrabold tabular-nums hover:underline"
              dir="ltr"
            >
              {formatTrPhone(phone)}
            </a>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button asChild className="rounded-xl">
                <a href={telHref(phone)}>
                  <Phone className="size-4" aria-hidden="true" />
                  {t('location.phone')}
                </a>
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() => setOverlay('assistant', true)}
              >
                <Bot className="size-4" aria-hidden="true" />
                {t('polyclinics.askAssistant')}
              </Button>
            </div>
          </div>
        </div>
        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="rounded-3xl border bg-card px-5 shadow-soft sm:px-7"
        >
          {items.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger className="py-5 text-base font-bold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
