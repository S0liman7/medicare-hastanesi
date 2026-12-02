import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { formatNumberTr } from '@medicare/shared';

/**
 * Counts up to `value` the first time it scrolls into view. Screen readers get
 * the final number straight away (the moving digits are aria-hidden).
 */
export function AnimatedCounter({
  value,
  suffix = '',
  duration = 1.6,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduced, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {formatNumberTr(reduced ? value : shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {formatNumberTr(value)}
        {suffix}
      </span>
    </span>
  );
}
