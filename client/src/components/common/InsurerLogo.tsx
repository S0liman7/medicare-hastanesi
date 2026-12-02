import type { PublicInsurer } from '@medicare/shared';

/**
 * Generated monogram logo (the insurers are fictional, so there is no real mark
 * to show). SGK is shown as text only, without the institution's emblem.
 */
export function InsurerLogo({ insurer }: { insurer: PublicInsurer }) {
  if (insurer.type === 'SGK') {
    return (
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-xl border-2 border-foreground/80 text-[13px] font-black tracking-tight"
      >
        SGK
      </span>
    );
  }
  return (
    <svg viewBox="0 0 44 44" className="size-11 shrink-0" aria-hidden="true">
      <rect width="44" height="44" rx="12" fill={insurer.color} />
      <path d="M0 32 Q22 22 44 32 V44 H0Z" fill="#ffffff" opacity="0.14" />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fontSize="15"
        fontWeight="800"
        fill="#ffffff"
        fontFamily="Plus Jakarta Sans Variable, sans-serif"
      >
        {insurer.monogram}
      </text>
    </svg>
  );
}
