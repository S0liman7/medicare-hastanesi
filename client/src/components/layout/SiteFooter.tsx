import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { formatTrPhone, telHref } from '@medicare/shared';
import { ROUTES, SECTION_LINKS, sectionHref } from '@/app/navigation';
import { useHospital } from '@/lib/queries';
import { Logo } from './Logo';

const FALLBACK_PHONE = '+902165550100';

/** Navy footer in both themes: contact, links, KVKK note and the demo disclaimer. */
export function SiteFooter() {
  const { t } = useTranslation();
  const hospital = useHospital().data;
  const phone = hospital?.phones.callCenter ?? FALLBACK_PHONE;
  const year = new Date().getFullYear();

  const linkClass = 'text-white/80 hover:text-white hover:underline underline-offset-4';

  return (
    <footer className="bg-navy text-white" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        {t('brand.name')}
      </h2>
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-sm text-[15px] text-white/80">{t('footer.about')}</p>
          <ul className="flex flex-col gap-2 text-[15px]">
            {hospital ? (
              <li className="flex items-start gap-2 text-white/80">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {hospital.address.line}, {hospital.address.postalCode} {hospital.address.district}{' '}
                  / {hospital.address.province}
                </span>
              </li>
            ) : null}
            <li>
              <a href={telHref(phone)} className={`flex items-center gap-2 ${linkClass}`}>
                <Phone className="size-4" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {formatTrPhone(phone)}
                </span>
              </a>
            </li>
            {hospital ? (
              <li>
                <a
                  href={`mailto:${hospital.email}`}
                  className={`flex items-center gap-2 ${linkClass}`}
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span dir="ltr">{hospital.email}</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <nav aria-label={t('nav.label')}>
          <h3 className="mb-4 text-sm font-bold text-white">{t('brand.short')}</h3>
          <ul className="flex flex-col gap-2.5 text-[15px]">
            {SECTION_LINKS.map((link) => (
              <li key={link.id}>
                <Link to={sectionHref(link.id)} className={linkClass}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t('footer.patients')}</h3>
          <ul className="flex flex-col gap-2.5 text-[15px]">
            <li>
              <Link to={ROUTES.booking} className={linkClass}>
                {t('nav.book')}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.login} className={linkClass}>
                {t('nav.login')}
              </Link>
            </li>
            <li>
              <a href="tel:112" className={linkClass}>
                {t('emergency.call')}
              </a>
            </li>
            <li>
              <Link to={ROUTES.design} className={linkClass}>
                {t('nav.design')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t('footer.legal')}</h3>
          <ul className="flex flex-col gap-2.5 text-[15px]">
            <li>
              <Link to={ROUTES.privacyNotice} className={linkClass}>
                {t('footer.privacyNotice')}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.cookies} className={linkClass}>
                {t('footer.cookies')}
              </Link>
            </li>
            <li>
              <Link to={ROUTES.patientRights} className={linkClass}>
                {t('footer.patientRights')}
              </Link>
            </li>
          </ul>
          <p className="mt-5 flex items-start gap-2 text-[13px] text-white/75">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true" />
            {t('footer.dataLocation')}
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-2 py-5 text-[13px] text-white/75 md:flex-row md:items-center md:justify-between">
          <p>{t('footer.copyright', { year })}</p>
          <p>{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
