import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { resolveTheme, setPreferences, usePreferences } from '@/lib/preferences';

/** Light/dark switch. Colours cross-fade (see html.theme-switching in index.css). */
export function ThemeToggle() {
  const { t } = useTranslation();
  const { theme } = usePreferences();
  const isDark = resolveTheme(theme) === 'dark';
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? t('prefs.toLight') : t('prefs.toDark')}
      onClick={() => setPreferences({ theme: isDark ? 'light' : 'dark' })}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {isDark ? (
            <Moon className="size-[18px]" aria-hidden="true" />
          ) : (
            <Sun className="size-[18px]" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
