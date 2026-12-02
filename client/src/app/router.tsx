import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { PageSkeleton } from '@/components/common/PageSkeleton';
import { LandingPage } from '@/features/landing/LandingPage';
import { NotFoundPage } from '@/features/misc/NotFoundPage';
import { PlaceholderPage } from '@/features/misc/PlaceholderPage';

// The design-system showcase is large and rarely visited, so it loads on demand.
const DesignPage = lazy(() => import('@/features/design/DesignPage'));

const lazyPage = (node: ReactNode) => <Suspense fallback={<PageSkeleton />}>{node}</Suspense>;

/** Routes use Turkish slugs in every language (the site's home market is Türkiye). */
export function createRouter() {
  return createBrowserRouter([
    {
      element: <PublicLayout />,
      children: [
        { index: true, element: <LandingPage /> },
        { path: 'tasarim', element: lazyPage(<DesignPage />) },
        { path: 'giris', element: <PlaceholderPage kind="login" phase={2} /> },
        { path: 'randevu', element: <PlaceholderPage kind="booking" phase={3} /> },
        { path: 'kvkk', element: <PlaceholderPage kind="legal" phase={2} /> },
        { path: 'cerez-politikasi', element: <PlaceholderPage kind="legal" phase={2} /> },
        { path: 'hasta-haklari', element: <PlaceholderPage kind="legal" phase={2} /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ]);
}
