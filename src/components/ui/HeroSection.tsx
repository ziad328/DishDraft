'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

// Lazy-load the R3F canvas (SSR incompatible)
const Hero3D = dynamic(() => import('@/components/3d/Hero3D').then(mod => mod.Hero3D), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-surface-container-low">
      <div className="w-10 h-10 border-4 border-primary-fixed border-t-primary rounded-full animate-spin" />
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section className="mb-8 flex flex-col md:flex-row gap-8 items-center min-h-100 md:min-h-125">
      {/* Left Side: Copy & Search */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full md:w-1/2 flex flex-col gap-4 pr-0 md:pr-8"
      >
        <h1 className="font-(family-name:--font-manrope) text-[32px] md:text-[48px] font-bold leading-tight md:leading-14 tracking-tight text-primary dark:text-primary">
          Fuel your body with DishDraft
        </h1>
        <p className="text-[18px] leading-7 font-normal text-on-surface-variant">
          Discover personalized nutrition, track your wellness journey, and master healthy cooking with our data-driven culinary tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md mt-2">
          <div className="relative grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} strokeWidth={1.5} />
            <input
              type="text"
              placeholder="Search recipes, ingredients..."
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-primary-fixed/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-surface-container-lowest text-on-background font-(family-name:--font-inter) text-[16px]"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold text-[14px] whitespace-nowrap hover:bg-primary-container transition-colors active:scale-95"
          >
            Start Cooking
          </motion.button>
        </div>
      </motion.div>

      {/* Right Side: Lazy-loaded 3D Scene */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        className="w-full md:w-1/2 h-100 md:h-125 rounded-2xl overflow-hidden relative bg-surface-container-low border border-primary-fixed/20 ambient-shadow"
      >
        <Hero3D />
        <div className="absolute inset-0 pointer-events-none bg-linear-to-tr from-surface-container/30 to-transparent" />
      </motion.div>
    </section>
  );
}

