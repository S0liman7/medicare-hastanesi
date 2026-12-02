import {
  Bell,
  CalendarCheck,
  ChevronDown,
  Info,
  Loader2,
  Settings,
  TrendingUp,
  User,
} from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import {
  formatDate,
  formatLongDate,
  formatTime,
  formatTrPhone,
  formatTry,
  isValidTckn,
  maskTckn,
  normalizeTrMobile,
  sortTr,
} from '@medicare/shared';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { EmergencyBanner } from '@/components/common/EmergencyBanner';
import { StatusBadge, type AppointmentStatus } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useDocumentTitle } from '@/lib/hooks';
import { usePreferences } from '@/lib/preferences';

const STATUSES: AppointmentStatus[] = [
  'PENDING',
  'CONFIRMED',
  'CHECKED_IN',
  'COMPLETED',
  'CANCELLED',
  'NO_SHOW',
];
const SWATCHES = [
  ['primary', '--primary'],
  ['primaryStrong', '--primary-strong'],
  ['navy', '--navy'],
  ['accent', '--accent'],
  ['success', '--success'],
  ['warning', '--warning'],
  ['danger', '--danger'],
  ['muted', '--muted'],
] as const;
const SORT_SAMPLE = ['Öztürk', 'Işık', 'Çelik', 'İnce', 'Can', 'Şahin', 'Doğan', 'Uysal', 'Ünal'];

function Block({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
      <h2 id={id} className="mb-6 text-xl font-extrabold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

function FormDemo() {
  const { t } = useTranslation();
  const [tckn, setTckn] = useState('10000000146');
  const [phone, setPhone] = useState('0532 123 45 67');
  const tcknOk = isValidTckn(tckn);
  const normalized = normalizeTrMobile(phone);
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-tckn">{t('design.forms.tckn')}</Label>
        <Input
          id="demo-tckn"
          inputMode="numeric"
          maxLength={11}
          value={tckn}
          onChange={(e) => setTckn(e.target.value.replace(/\D/g, ''))}
          aria-invalid={!tcknOk}
          aria-describedby="demo-tckn-hint"
          dir="ltr"
        />
        <p
          id="demo-tckn-hint"
          className={tcknOk ? 'text-[13px] text-success' : 'text-[13px] text-danger'}
        >
          {tcknOk
            ? `${t('design.forms.tcknValid')} · ${maskTckn(tckn)}`
            : t('design.forms.tcknInvalid')}
        </p>
        <p className="text-[13px] text-muted-foreground">{t('design.forms.tcknHint')}</p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-phone">{t('design.forms.phone')}</Label>
        <Input
          id="demo-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={!normalized}
          aria-describedby="demo-phone-hint"
          placeholder={t('design.forms.phoneHint')}
          dir="ltr"
        />
        <p
          id="demo-phone-hint"
          className={normalized ? 'text-[13px] text-success' : 'text-[13px] text-danger'}
        >
          {normalized
            ? t('design.forms.phoneValid', { phone: formatTrPhone(normalized) })
            : t('design.forms.phoneInvalid')}
        </p>
      </div>
      <div className="flex items-start justify-between gap-4 rounded-2xl border p-4">
        <div>
          <Label htmlFor="demo-sms">{t('design.forms.sms')}</Label>
          <p className="mt-1 text-[13px] text-muted-foreground">{t('design.forms.smsHint')}</p>
        </div>
        <Switch id="demo-sms" defaultChecked />
      </div>
    </div>
  );
}

function OverlayDemo() {
  const { t } = useTranslation();
  const tabs = t('design.overlays.tabs', { returnObjects: true });
  const tabBodies = t('design.overlays.tabsBody', { returnObjects: true });
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">{t('design.overlays.dialog')}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('design.overlays.dialogTitle')}</DialogTitle>
              <DialogDescription>{t('design.overlays.dialogBody')}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">{t('common.close')}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button onClick={() => toast.success(t('design.overlays.toastText'))}>
                  {t('design.overlays.confirm')}
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Bell className="size-4" aria-hidden="true" />
              {t('design.overlays.sheet')}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{t('design.overlays.sheetTitle')}</SheetTitle>
              <SheetDescription>{t('design.overlays.sheetBody')}</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Button variant="outline" onClick={() => toast.success(t('design.overlays.toastText'))}>
          {t('design.overlays.toast')}
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">
              <Info className="size-4" aria-hidden="true" />
              {t('design.overlays.tooltip')}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{t('design.overlays.tooltipText')}</TooltipContent>
        </Tooltip>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {t('design.overlays.dropdown')}
              <ChevronDown className="size-4" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>
              <User aria-hidden="true" />
              {t('design.overlays.profile')}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings aria-hidden="true" />
              {t('design.overlays.settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">{t('design.overlays.logout')}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Tabs defaultValue="tab-0" className="max-w-xl">
        <TabsList>
          {tabs.map((label, i) => (
            <TabsTrigger key={label} value={`tab-${i}`}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabBodies.map((body, i) => (
          <TabsContent
            key={body}
            value={`tab-${i}`}
            className="rounded-2xl border p-4 text-[15px] text-muted-foreground"
          >
            {body}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function LocaleDemo() {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  const sample = new Date('2026-12-02T06:30:00Z');
  const rows: [string, string][] = [
    [t('design.locale.money'), formatTry(125000)],
    [t('design.locale.date'), formatDate(sample)],
    [t('design.locale.time'), formatTime(sample)],
    [t('design.locale.longDate'), formatLongDate(sample, lang)],
    [t('design.locale.phone'), formatTrPhone('+905321234567')],
    [t('design.locale.tckn'), maskTckn('10000000146')],
    [t('design.locale.sorting'), sortTr(SORT_SAMPLE, (s) => s).join(' · ')],
    [t('design.locale.search'), t('design.locale.searchExample')],
  ];
  return (
    <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-[15px] font-semibold text-muted-foreground">{label}</dt>
          <dd className="text-[15px] font-medium tabular-nums">
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Living style guide: tokens and components, switching with theme and language. */
export default function DesignPage() {
  const { t } = useTranslation();
  useDocumentTitle(t('design.title'));
  return (
    <div className="container-page flex flex-col gap-6 py-12 lg:py-16">
      <header className="max-w-3xl">
        <Badge variant="secondary">{t('common.demo')}</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
          {t('design.title')}
        </h1>
        <p className="mt-3 text-[17px] text-muted-foreground">{t('design.intro')}</p>
      </header>

      <Block title={t('design.sections.colors')}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SWATCHES.map(([key, token]) => (
            <li key={key} className="overflow-hidden rounded-2xl border">
              <span className="block h-20" style={{ background: `var(${token})` }} />
              <span className="block p-3">
                <span className="block text-sm font-bold">{t(`design.colors.${key}`)}</span>
                <code className="text-[13px] text-muted-foreground">{token}</code>
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t('design.sections.type')}>
        <div className="flex flex-col gap-4">
          <p className="text-5xl leading-[1.05] font-extrabold tracking-tight">
            {t('design.type.display')}
          </p>
          <p className="text-2xl font-bold tracking-tight">{t('design.type.heading')}</p>
          <p className="text-base">{t('design.type.body')}</p>
          <p className="text-[13px] text-muted-foreground">{t('design.type.small')}</p>
        </div>
      </Block>

      <Block title={t('design.sections.buttons')}>
        <div className="flex flex-wrap items-center gap-3">
          <Button>
            <CalendarCheck className="size-4" aria-hidden="true" />
            {t('design.buttons.primary')}
          </Button>
          <Button variant="secondary">{t('design.buttons.secondary')}</Button>
          <Button variant="outline">{t('design.buttons.outline')}</Button>
          <Button variant="ghost">{t('design.buttons.ghost')}</Button>
          <Button variant="destructive">{t('design.buttons.destructive')}</Button>
          <Button disabled>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            {t('design.buttons.loading')}
          </Button>
          <Button size="sm">{t('design.buttons.primary')}</Button>
          <Button size="lg">{t('design.buttons.primary')}</Button>
        </div>
      </Block>

      <Block title={t('design.sections.statuses')}>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
      </Block>

      <Block title={t('design.sections.forms')}>
        <FormDemo />
      </Block>

      <Block title={t('design.sections.cards')}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="lift rounded-3xl border bg-card p-5 shadow-soft">
            <p className="text-sm text-muted-foreground">{t('design.cards.kpi')}</p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight">
              <AnimatedCounter value={128} />
            </p>
            <p className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-success">
              <TrendingUp className="size-4" aria-hidden="true" />
              {t('design.cards.kpiChange')}
            </p>
          </article>
          <div className="mesh rounded-3xl p-4">
            <article className="glass h-full rounded-2xl p-5">
              <p className="font-bold">{t('design.cards.glass')}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t('design.cards.glassBody')}</p>
            </article>
          </div>
          <article className="lift rounded-3xl bg-navy p-5 text-white">
            <p className="font-bold">{t('design.cards.bento')}</p>
            <p className="mt-1 text-sm text-white/80">{t('design.cards.bentoBody')}</p>
          </article>
          <article
            className="rounded-3xl border bg-card p-5"
            aria-label={t('design.cards.skeleton')}
          >
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="mt-3 h-10 w-1/2" />
            <Skeleton className="mt-3 h-4 w-full" />
          </article>
        </div>
      </Block>

      <Block title={t('design.sections.overlays')}>
        <OverlayDemo />
      </Block>

      <Block title={t('design.sections.locale')}>
        <LocaleDemo />
      </Block>

      <Block title={t('design.sections.emergency')}>
        <EmergencyBanner live={false} />
      </Block>
    </div>
  );
}
