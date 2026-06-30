'use client';

import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  noPadding?: boolean;
}

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function BentoCard({ children, className = '', delay = 0, noPadding = false }: BentoCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={delay}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={`bg-surface-container-lowest border border-primary-fixed/20 rounded-2xl ambient-shadow hover:shadow-lg transition-shadow ${noPadding ? '' : 'p-6'} ${className}`}
    >
      {children}
    </motion.article>
  );
}

