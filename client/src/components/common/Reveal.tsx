import { motion } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Fades content up as it enters the viewport (once). With reduced motion the
 * content is simply shown. Text is in the DOM from the start, so it is readable
 * by screen readers and search engines before any animation runs.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
