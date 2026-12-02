import { Bot, Info, Mic, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useOverlay } from '@/lib/ui-store';

interface Bubble {
  from: 'bot' | 'user';
  text: string;
}

/**
 * Floating MediAsistan button (bottom-end corner) and its chat panel.
 * Phase 1 ships the shell: greeting, disclaimer, quick-reply chips and input.
 * Phase 5 connects it to the Claude-backed chat API with streaming and tools.
 */
export function AssistantLauncher() {
  const { t } = useTranslation();
  const [open, setOpen] = useOverlay('assistant');
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const chips = t('assistant.chips', { returnObjects: true });

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const answerChip = (chip: string) =>
    setBubbles((prev) => [
      ...prev,
      { from: 'user', text: chip },
      { from: 'bot', text: t('assistant.comingSoon') },
    ]);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-labelledby="assistant-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed end-3 bottom-24 z-50 flex max-h-[min(640px,calc(100svh-8rem))] w-[min(400px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border bg-card shadow-lift outline-none sm:end-6"
          >
            <div className="flex items-center gap-3 bg-navy px-4 py-3.5 text-white">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-navy">
                <Bot className="size-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p id="assistant-title" className="font-extrabold">
                  {t('assistant.title')}
                </p>
                <p className="text-[13px] text-white/80">{t('assistant.subtitle')}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 hover:text-white"
                aria-label={t('common.close')}
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
              >
                <X className="size-5" aria-hidden="true" />
              </Button>
            </div>

            <p className="flex items-center gap-2 border-b bg-warning-soft px-4 py-2 text-[13px] font-medium text-warning-strong">
              <Info className="size-4 shrink-0" aria-hidden="true" />
              {t('assistant.disclaimer')}
            </p>

            <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
              <p className="max-w-[85%] rounded-2xl rounded-ss-md bg-muted px-4 py-2.5 text-[15px]">
                {t('assistant.greeting')}
              </p>
              {bubbles.map((bubble, i) => (
                <p
                  key={i}
                  className={
                    bubble.from === 'user'
                      ? 'max-w-[85%] self-end rounded-2xl rounded-se-md bg-primary px-4 py-2.5 text-[15px] text-primary-foreground'
                      : 'max-w-[85%] rounded-2xl rounded-ss-md bg-muted px-4 py-2.5 text-[15px]'
                  }
                >
                  {bubble.text}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => answerChip(chip)}
                  className="rounded-full border border-primary-strong/40 px-3 py-1.5 text-[13px] font-semibold text-primary-strong transition-colors hover:bg-accent"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              className="flex items-center gap-2 border-t p-3"
              onSubmit={(event) => event.preventDefault()}
            >
              <label htmlFor="assistant-input" className="sr-only">
                {t('assistant.placeholder')}
              </label>
              <input
                id="assistant-input"
                disabled
                placeholder={t('assistant.placeholder')}
                className="h-11 flex-1 rounded-xl border border-input bg-background px-3 text-[15px] disabled:cursor-not-allowed disabled:opacity-70"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled
                aria-label={t('assistant.placeholder')}
              >
                <Mic className="size-4" aria-hidden="true" />
              </Button>
              <Button type="submit" size="icon" disabled aria-label={t('assistant.send')}>
                <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={t('assistant.open')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed end-4 bottom-5 z-50 flex h-14 items-center gap-2 rounded-full bg-navy ps-2 pe-5 text-white shadow-lift sm:end-6 sm:bottom-6"
      >
        <span className="relative flex size-10 items-center justify-center rounded-full bg-primary text-navy">
          <Bot className="size-5" aria-hidden="true" />
          <span className="absolute -end-0.5 -top-0.5 size-3 rounded-full border-2 border-navy bg-mint" />
        </span>
        <span className="text-[15px] font-bold">{t('assistant.title')}</span>
      </motion.button>
    </>
  );
}
