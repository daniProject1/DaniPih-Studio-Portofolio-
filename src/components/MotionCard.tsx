import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  testId?: string;
  as?: 'article' | 'div';
}

/**
 * Reusable interactive card wrapper powered by motion/react for
 * smooth viewport entrance animations and tactile hover lift.
 */
export function MotionCard({
  children,
  className = '',
  delay = 0,
  testId,
  as = 'article',
}: MotionCardProps) {
  const Component = as === 'div' ? motion.div : motion.article;

  return (
    <Component
      data-testid={testId}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px 60px 0px' }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
      }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
