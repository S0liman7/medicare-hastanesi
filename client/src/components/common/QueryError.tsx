import { RefreshCw, TriangleAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

/** Inline error state with a retry button, for sections fed by the API. */
export function QueryError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-2xl border border-danger/30 bg-danger-soft p-5 text-danger-strong sm:flex-row sm:items-center"
    >
      <TriangleAlert className="size-5 shrink-0" aria-hidden="true" />
      <p className="flex-1 font-medium">{t('common.loadFailed')}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RefreshCw className="size-4" aria-hidden="true" />
        {t('common.retry')}
      </Button>
    </div>
  );
}
