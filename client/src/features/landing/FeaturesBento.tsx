import {
  Ambulance,
  Bot,
  CalendarCheck,
  FileHeart,
  Lock,
  ShieldCheck,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { formatTry } from '@medicare/shared';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { cn } from '@/lib/utils';

type FeatureKey = 'booking' | 'assistant' | 'results' | 'insurance' | 'privacy' | 'emergency';

function Tile({
  feature,
  icon: Icon,
  className,
  tone = 'card',
  children,
}: {
  feature: FeatureKey;
  icon: LucideIcon;
  className?: string;
  tone?: 'card' | 'navy' | 'accent';
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <article
      className={cn(
        'lift flex h-full flex-col overflow-hidden rounded-3xl border p-6 shadow-soft sm:p-7',
        tone === 'card' && 'bg-card',
        tone === 'navy' && 'border-transparent bg-navy text-white',
        tone === 'accent' && 'border-transparent bg-accent text-accent-foreground',
        className,
      )}
    >
      <span
        className={cn(
          'flex size-11 items-center justify-center rounded-2xl',
          tone === 'navy' ? 'bg-primary text-navy' : 'bg-primary/15 text-primary-strong',
          tone === 'accent' && 'bg-card text-primary-strong',
        )}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-bold">{t(`features.items.${feature}.title`)}</h3>
      <p
        className={cn(
          'mt-2 text-[15px]',
          tone === 'navy' ? 'text-white/80' : 'text-muted-foreground',
          tone === 'accent' && 'text-accent-foreground/85',
        )}
      >
        {t(`features.items.${feature}.body`)}
      </p>
      {children ? <div className="mt-auto pt-6">{children}</div> : null}
    </article>
  );
}

/** Bento grid: 3 columns on desktop, tiles of different sizes, each with a small visual. */
export function FeaturesBento() {
  const { t } = useTranslation();
  const chips = t('assistant.chips', { returnObjects: true });
  return (
    <section aria-labelledby="features-title" className="py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          id="features-title"
          title={t('features.title')}
          subtitle={t('features.subtitle')}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto]">
          <Reveal className="lg:col-span-2">
            <Tile feature="booking" icon={CalendarCheck}>
              <div aria-hidden="true" className="flex flex-wrap gap-2" dir="ltr">
                {['08:45', '09:30', '10:15', '11:00', '13:30', '14:15'].map((slot, i) => (
                  <span
                    key={slot}
                    className={cn(
                      'rounded-xl border px-3.5 py-2 text-sm font-semibold tabular-nums',
                      i === 1
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'bg-background',
                      i === 4 && 'text-muted-foreground line-through',
                    )}
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </Tile>
          </Reveal>
          <Reveal className="md:row-span-2" delay={0.06}>
            <Tile feature="assistant" icon={Bot} tone="navy">
              <div aria-hidden="true" className="flex flex-col gap-2">
                <p className="self-end rounded-2xl rounded-se-md bg-primary px-3 py-2 text-sm text-navy">
                  {chips[2]}
                </p>
                <p className="max-w-[90%] rounded-2xl rounded-ss-md bg-white/10 px-3 py-2 text-sm">
                  {t('hero.chat.bot')}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/25 px-2.5 py-1 text-[13px]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </Tile>
          </Reveal>
          <Reveal delay={0.04}>
            <Tile feature="results" icon={FileHeart}>
              <div
                aria-hidden="true"
                className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3 text-sm"
              >
                <span className="font-semibold">HbA1c</span>
                <span className="tabular-nums">5,4 %</span>
                <span className="rounded-full bg-success-soft px-2 py-0.5 text-[13px] font-semibold text-success-strong">
                  {t('status.COMPLETED')}
                </span>
              </div>
            </Tile>
          </Reveal>
          <Reveal delay={0.08}>
            <Tile feature="insurance" icon={WalletCards}>
              <div aria-hidden="true" className="grid grid-cols-2 gap-2 text-sm">
                <span className="rounded-2xl bg-muted px-3 py-2">
                  <span className="block text-[13px] text-muted-foreground">SGK</span>
                  <span className="font-bold tabular-nums">{formatTry(180000)}</span>
                </span>
                <span className="rounded-2xl bg-accent px-3 py-2 text-accent-foreground">
                  <span className="block text-[13px] opacity-80">
                    {t('insurers.types.SELF_PAY')}
                  </span>
                  <span className="font-bold tabular-nums">{formatTry(25000)}</span>
                </span>
              </div>
            </Tile>
          </Reveal>
          <Reveal delay={0.04}>
            <Tile feature="privacy" icon={ShieldCheck} tone="accent">
              <div aria-hidden="true" className="flex flex-wrap gap-2 text-[13px] font-bold">
                <span className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5">
                  <Lock className="size-3.5" />
                  AES-256-GCM
                </span>
                <span className="rounded-full bg-card px-3 py-1.5">KVKK 6698</span>
                <span className="rounded-full bg-card px-3 py-1.5">TR</span>
              </div>
            </Tile>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.08}>
            <Tile feature="emergency" icon={Ambulance}>
              <a
                href="tel:112"
                className="inline-flex items-center gap-3 rounded-2xl bg-emergency px-5 py-3 font-black text-white hover:brightness-110"
              >
                <span className="text-2xl tabular-nums">112</span>
                <span className="text-sm font-bold">{t('emergency.call')}</span>
              </a>
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
