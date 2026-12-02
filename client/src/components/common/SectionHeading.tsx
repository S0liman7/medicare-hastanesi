import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Section title + one-line lede; the id is used by aria-labelledby on the section. */
export function SectionHeading({
  id,
  title,
  subtitle,
  action,
  className,
}: {
  id: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className="max-w-2xl">
        <h2 id={id} className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
          {title}
        </h2>
        {subtitle ? <p className="mt-3 text-[17px] text-muted-foreground">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
