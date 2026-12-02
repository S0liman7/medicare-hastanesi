import {
  Car,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  TrainFront,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { formatTrPhone, pickText, telHref, type PublicHospitalInfo } from '@medicare/shared';
import { QueryError } from '@/components/common/QueryError';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { usePreferences } from '@/lib/preferences';
import { useHospital } from '@/lib/queries';

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border bg-card p-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="text-[15px]">
        <h3 className="font-bold">{title}</h3>
        <div className="mt-1 text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}

/** Schematic neighbourhood map: roads, a park, the M4 line and the hospital pin. */
function SchematicMap({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={label} className="h-full w-full">
      <rect width="480" height="360" fill="var(--muted)" />
      <path
        d="M300 30c60-10 140 10 160 60s-20 90-70 90-110-40-110-80 0-60 20-70z"
        fill="color-mix(in oklab, var(--success) 22%, var(--muted))"
      />
      <g stroke="var(--card)" strokeLinecap="round" fill="none">
        <path d="M-10 250 L490 200" strokeWidth="26" />
        <path d="M150 -10 L190 370" strokeWidth="18" />
        <path d="M-10 90 L300 120 L490 110" strokeWidth="12" />
        <path d="M330 200 L360 370" strokeWidth="12" />
      </g>
      <path
        d="M-10 318 C120 300 220 330 340 290 S470 250 490 250"
        stroke="#E11D74"
        strokeWidth="6"
        fill="none"
        strokeDasharray="1 0"
      />
      <circle cx="96" cy="306" r="11" fill="#E11D74" stroke="var(--card)" strokeWidth="4" />
      <text
        x="96"
        y="340"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="var(--foreground)"
        paintOrder="stroke"
        stroke="var(--muted)"
        strokeWidth="5"
      >
        M4 Kozyatağı
      </text>
      <path
        d="M96 306 C140 270 200 240 236 196"
        stroke="var(--primary-strong)"
        strokeWidth="3"
        strokeDasharray="6 7"
        fill="none"
      />
      <g transform="translate(236 168)">
        <circle r="34" fill="var(--primary)" opacity="0.18" />
        <path
          d="M0 22 C-14 4 -20 -6 -20 -16 a20 20 0 0 1 40 0 c0 10 -6 20 -20 38z"
          fill="var(--navy)"
        />
        <path d="M-4 -26h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#0EA5A4" />
      </g>
      <text
        x="270"
        y="160"
        fontSize="17"
        fontWeight="800"
        fill="var(--foreground)"
        paintOrder="stroke"
        stroke="var(--muted)"
        strokeWidth="5"
      >
        MediCare
      </text>
    </svg>
  );
}

function MapCard({ hospital }: { hospital: PublicHospitalInfo }) {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);
  const { lat, lng } = hospital.coordinates;
  const bbox = [lng - 0.008, lat - 0.005, lng + 0.008, lat + 0.005].join(',');
  return (
    <div className="flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border bg-card shadow-soft">
      <div className="relative flex-1">
        {loaded ? (
          <iframe
            title={t('location.mapTitle')}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0">
            <SchematicMap label={t('location.mapAlt')} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center">
        {!loaded ? (
          <p className="flex-1 text-[13px] text-muted-foreground">{t('location.mapConsent')}</p>
        ) : (
          <span className="flex-1" />
        )}
        <div className="flex flex-wrap gap-2">
          {!loaded ? (
            <Button variant="outline" className="rounded-xl" onClick={() => setLoaded(true)}>
              <MapPin className="size-4" aria-hidden="true" />
              {t('location.loadMap')}
            </Button>
          ) : null}
          <Button asChild className="rounded-xl">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation className="size-4" aria-hidden="true" />
              {t('location.directions')}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function LocationSection() {
  const { t } = useTranslation();
  const { lang } = usePreferences();
  const hospital = useHospital();
  const h = hospital.data;

  return (
    <section id="ulasim" aria-labelledby="location-title" className="bg-muted py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          id="location-title"
          title={t('location.title')}
          subtitle={t('location.subtitle')}
        />
        {hospital.isError ? (
          <QueryError onRetry={() => void hospital.refetch()} />
        ) : !h ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-[420px] rounded-3xl" />
            <Skeleton className="h-[420px] rounded-3xl" />
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow icon={MapPin} title={t('location.address')}>
                <address className="not-italic">
                  {h.address.line}
                  <br />
                  {h.address.postalCode} {h.address.district} / {h.address.province}
                </address>
              </InfoRow>
              <InfoRow icon={Clock} title={t('location.hours')}>
                <p>{pickText(h.hours.outpatient, lang)}</p>
                <p>{pickText(h.hours.saturday, lang)}</p>
              </InfoRow>
              <InfoRow icon={Users} title={t('location.visiting')}>
                {pickText(h.visitingHours, lang)}
              </InfoRow>
              <InfoRow icon={Car} title={t('location.parking')}>
                {pickText(h.parking, lang)}
              </InfoRow>
              <div className="sm:col-span-2">
                <InfoRow icon={TrainFront} title={t('location.transport')}>
                  <ul className="flex list-disc flex-col gap-1 ps-4">
                    {h.transport.map((line) => (
                      <li key={line.tr}>{pickText(line, lang)}</li>
                    ))}
                  </ul>
                </InfoRow>
              </div>
              <InfoRow icon={Phone} title={t('location.phone')}>
                <a
                  href={telHref(h.phones.callCenter)}
                  className="font-semibold text-primary-strong hover:underline"
                  dir="ltr"
                >
                  {formatTrPhone(h.phones.callCenter)}
                </a>
              </InfoRow>
              <InfoRow icon={Mail} title={t('location.email')}>
                <a
                  href={`mailto:${h.email}`}
                  className="font-semibold break-all text-primary-strong hover:underline"
                  dir="ltr"
                >
                  {h.email}
                </a>
              </InfoRow>
            </div>
            <MapCard hospital={h} />
          </div>
        )}
      </div>
    </section>
  );
}
