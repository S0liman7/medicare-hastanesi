import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { resolveTheme, usePreferences } from '@/lib/preferences';

/** Toasts (shadcn/ui on sonner), following the app's own theme and text direction. */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme, lang } = usePreferences();

  return (
    <Sonner
      theme={resolveTheme(theme)}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-success" />,
        info: <InfoIcon className="size-4 text-primary-strong" />,
        warning: <TriangleAlertIcon className="size-4 text-warning" />,
        error: <OctagonXIcon className="size-4 text-danger" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
