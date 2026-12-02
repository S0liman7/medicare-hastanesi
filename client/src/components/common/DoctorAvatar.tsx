import { initialsOf } from '@medicare/shared';
import { cn } from '@/lib/utils';

/** Five calm gradients; each doctor always gets the same one (hash of the id). */
const GRADIENTS = [
  'from-[#0EA5A4] to-[#0B5E7E]',
  'from-[#14B8A6] to-[#1D5FD1]',
  'from-[#0B7F7E] to-[#0B1F3A]',
  'from-[#22C3B4] to-[#0E7490]',
  'from-[#1D9A8A] to-[#3B4CA8]',
];

function hash(value: string): number {
  let h = 0;
  for (const char of value) h = (h * 31 + char.charCodeAt(0)) >>> 0;
  return h;
}

/** Initials portrait. Real photos replace it once doctors upload one (phase 6). */
export function DoctorAvatar({
  id,
  name,
  className,
}: {
  id: string;
  name: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-xl font-extrabold text-white shadow-soft',
        GRADIENTS[hash(id) % GRADIENTS.length],
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}
