import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router';
import { AssistantLauncher } from '@/features/assistant/AssistantLauncher';
import { usePreferences } from '@/lib/preferences';
import { CommandPalette } from './CommandPalette';
import { EmergencyBar } from './EmergencyBar';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Keeps i18next in step with the saved language preference. */
function useLanguageSync() {
  const { i18n } = useTranslation();
  const { lang } = usePreferences();
  useEffect(() => {
    if (i18n.language !== lang) void i18n.changeLanguage(lang);
  }, [i18n, lang]);
}

/** New page: start at the top. Hash link (/#doktorlar): scroll to that section. */
function useScrollManagement() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
}

/** Public site frame: skip link, 112 strip, header, animated page, footer, overlays. */
export function PublicLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  useLanguageSync();
  useScrollManagement();

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>
      <EmergencyBar />
      <SiteHeader />
      <motion.main
        id="main"
        tabIndex={-1}
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        className="flex-1 outline-none"
      >
        <Outlet />
      </motion.main>
      <SiteFooter />
      <CommandPalette />
      <AssistantLauncher />
    </div>
  );
}
