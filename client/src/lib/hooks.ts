import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/** Sets the browser tab title: "<page> | MediCare Hastanesi" (or the brand alone). */
export function useDocumentTitle(page?: string) {
  const { t } = useTranslation();
  const brand = t('brand.name');
  useEffect(() => {
    document.title = page ? `${page} | ${brand}` : `${brand} | ${t('brand.tagline')}`;
  }, [page, brand, t]);
}
