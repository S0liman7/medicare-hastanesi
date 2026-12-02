import {
  BellRing,
  Bot,
  CalendarCheck,
  CalendarClock,
  CircleCheck,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES } from '@/app/navigation';
import { DoctorAvatar } from '@/components/common/DoctorAvatar';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { setOverlay } from '@/lib/ui-store';
import { cn } from '@/lib/utils';

const SLOTS = ['09:30', '10:00', '10:15', '11:00'];

/** The illustrated side of the hero: a sample appointment card and a chat preview. */
function HeroVisual() {
  const { t } = useTranslation();
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px] lg:h-[460px]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
        className="glass relative rounded-3xl p-5 shadow-lift sm:p-6 lg:absolute lg:end-0 lg:top-0 lg:w-[400px]"
      >
        <p className="text-[13px] font-semibold text-muted-foreground">{t('hero.card.label')}</p>
        <div className="mt-3 flex items-center gap-3">
          <DoctorAvatar id="ayse-yildirim" name="Ayşe Yıldırım" className="size-14" />
          <div>
            <p className="font-bold">{t('hero.card.doctor')}</p>
            <p className="text-sm text-muted-foreground">{t('hero.card.department')}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-background/70 p-3">
          <span className="flex items-center gap-2 font-semibold">
            <CalendarClock className="size-4 text-primary-strong" />
            {t('hero.card.when')}
          </span>
          <StatusBadge status="CONFIRMED" />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2" dir="ltr">
          {SLOTS.map((slot, i) => (
            <span
              key={slot}
              className={cn(
                'rounded-xl border py-2 text-center text-sm font-semibold tabular-nums',
                i === 0 ? 'border-primary bg-primary text-primary-foreground' : 'bg-card/60',
              )}
            >
              {slot}
            </span>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-2 text-[13px] text-muted-foreground">
          <BellRing className="size-4" />
          {t('hero.card.reminder')}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative mt-4 flex flex-col gap-2.5 rounded-3xl border bg-card p-4 shadow-lift lg:absolute lg:start-0 lg:bottom-0 lg:mt-0 lg:w-[340px]"
      >
        <p className="max-w-[90%] self-end rounded-2xl rounded-se-md bg-primary px-3.5 py-2 text-[14px] text-primary-foreground">
          {t('hero.chat.user')}
        </p>
        <div className="flex items-end gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-navy text-primary">
            <Bot className="size-4" />
          </span>
          <p className="rounded-2xl rounded-ss-md bg-muted px-3.5 py-2 text-[14px]">
            {t('hero.chat.bot')}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.4, delay: 0.6 },
          scale: { duration: 0.4, delay: 0.6 },
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 },
        }}
        className="absolute end-2 -bottom-4 hidden items-center gap-2 rounded-2xl bg-navy px-4 py-2.5 text-sm font-bold text-white shadow-lift sm:flex lg:end-6 lg:bottom-24"
      >
        <Siren className="size-4 text-red-300" />
        {t('hero.trust', { returnObjects: true })[0]}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const { t } = useTranslation();
  const trust = t('hero.trust', { returnObjects: true });
  return (
    <section
      className="mesh relative overflow-hidden motion-safe:animate-mesh"
      aria-labelledby="hero-title"
    >
      <div className="container-page grid items-center gap-12 pt-8 pb-20 lg:grid-cols-[1.08fr_1fr] lg:pt-14 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-strong/25 bg-card/70 px-3 py-1.5 text-[13px] font-semibold text-primary-strong">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {t('hero.badge')}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[40px] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[60px]"
          >
            {t('hero.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-xl px-6 text-base">
              <Link to={ROUTES.booking}>
                <CalendarCheck className="size-5" aria-hidden="true" />
                {t('hero.book')}
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl bg-card/70 px-6 text-base"
              onClick={() => setOverlay('assistant', true)}
            >
              <Bot className="size-5" aria-hidden="true" />
              {t('hero.assistant')}
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CircleCheck className="size-4 text-primary-strong" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
        <HeroVisual />
      </div>
    </section>
  );
}
