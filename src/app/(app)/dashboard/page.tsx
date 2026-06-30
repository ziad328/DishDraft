'use client';

import HeroSection from '@/components/ui/HeroSection';
import BentoCard from '@/components/ui/BentoCard';
import Link from 'next/link';
import { Star, Edit, PlusCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

// ─── Mock Data ───────────────────────────────────────────────────────────────

const recipeOfDay = {
  title: 'Harvest Grain Bowl',
  tags: ['Vegan', 'High Fiber', 'Under 500 kcal'],
  description:
    'A nutrient-dense powerhouse packed with ancient grains, roasted seasonal vegetables, and a vibrant tahini dressing. Perfect for sustained energy.',
  imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
};

const todaysMeals = [
  { label: 'Breakfast', name: 'Oatmeal & Berries', cals: '320', icon: '🌾', filled: true },
  { label: 'Lunch', name: 'Harvest Grain Bowl', cals: '450', icon: '🥗', filled: true },
  { label: 'Dinner', name: 'Not planned yet', cals: null, icon: '🍽️', filled: false },
];

const pantryItems = [
  { id: 'item1', name: 'Spinach', category: 'Produce' },
  { id: 'item2', name: 'Quinoa', category: 'Grains' },
  { id: 'item3', name: 'Avocados', category: 'Produce' },
];

// ─── Nutrition Donut SVG ─────────────────────────────────────────────────────

function NutritionDonut() {
  const R = 40;
  const C = 2 * Math.PI * R;
  return (
    <div className="relative w-32 h-32 my-4">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Fat track (background) */}
        <circle className="text-surface-container-high" cx="50" cy="50" fill="transparent" r={R}
          stroke="currentColor" strokeWidth="12" />
        {/* Carbs 50% */}
        <circle className="text-secondary-fixed" cx="50" cy="50" fill="transparent" r={R}
          stroke="currentColor" strokeDasharray={`${C}`} strokeDashoffset={`${C * 0.5}`} strokeWidth="12" />
        {/* Protein 30% */}
        <circle className="text-primary" cx="50" cy="50" fill="transparent" r={R}
          stroke="currentColor" strokeDasharray={`${C}`} strokeDashoffset={`${C * 0.7}`} strokeWidth="12" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-[24px] font-semibold leading-8 text-primary">1.2k</span>
        <span className="text-[12px] leading-4 font-medium text-on-surface-variant">kcal</span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Dashboard() {
  return (
    <div className="w-full flex flex-col">

      {/* Hero Section */}
      <HeroSection />

      {/* ── Bento Grid Section ─────────────────────────────────────── */}
      <section>
        <h2 className="font-(family-name:--font-manrope) text-[24px] font-semibold leading-8 text-primary mb-4">
          Your Nutrition Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Card 1: Recipe of the Day — col-span-8 */}
          <BentoCard className="md:col-span-8 flex! flex-col sm:flex-row gap-6" delay={0.0}>
            <div className="w-full sm:w-1/2 h-48 sm:h-auto rounded-xl overflow-hidden shrink-0">
              <img
                src={recipeOfDay.imageUrl}
                alt={recipeOfDay.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between py-1 grow">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star size={14} className="text-primary fill-primary" />
                  <span className="font-(family-name:--font-jetbrains-mono) text-[12px] font-medium tracking-wider text-primary uppercase">
                    Recipe of the Day
                  </span>
                </div>
                <h3 className="font-(family-name:--font-manrope) text-[24px] font-semibold leading-8 text-primary mb-2">
                  {recipeOfDay.title}
                </h3>
                <p className="text-[16px] leading-6 text-on-surface-variant line-clamp-3">
                  {recipeOfDay.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {recipeOfDay.tags.map((tag) => (
                  <span key={tag} className="bg-primary-fixed text-primary px-3 py-1 rounded-full font-(family-name:--font-jetbrains-mono) text-[12px] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Card 2: Nutrition Tracker — col-span-4 */}
          <BentoCard className="md:col-span-4 flex flex-col items-center justify-center" delay={0.1}>
            <h3 className="font-(family-name:--font-jetbrains-mono) text-[14px] font-medium tracking-wide text-on-surface-variant w-full text-left mb-2">
              Nutrition Tracker
            </h3>
            <NutritionDonut />
            <div className="w-full flex justify-between mt-4 font-(family-name:--font-jetbrains-mono) text-[12px] font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-on-surface-variant">Pro 30%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-secondary-fixed" />
                <span className="text-on-surface-variant">Carb 50%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-surface-container-high" />
                <span className="text-on-surface-variant">Fat 20%</span>
              </div>
            </div>
          </BentoCard>

          {/* Card 3: Today's Meals — col-span-6 */}
          <BentoCard className="md:col-span-6 flex flex-col" delay={0.2}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-(family-name:--font-jetbrains-mono) text-[14px] font-medium tracking-wide text-on-surface-variant">
                Today&apos;s Meals
              </h3>
              <motion.button whileTap={{ scale: 0.95 }} className="text-primary hover:bg-primary-fixed/50 p-1 rounded-full transition-colors">
                <Edit size={14} />
              </motion.button>
            </div>
            <div className="flex flex-col gap-2">
              {todaysMeals.map((meal) => (
                <div
                  key={meal.label}
                  className={`flex items-center gap-3 p-2 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer group ${!meal.filled ? 'opacity-60' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors ${
                    meal.filled
                      ? 'bg-secondary-fixed text-primary group-hover:bg-primary group-hover:text-on-primary'
                      : 'border border-dashed border-primary-fixed text-on-surface-variant'
                  }`}>
                    {meal.icon}
                  </div>
                  <div className="grow">
                    <div className="font-(family-name:--font-jetbrains-mono) text-[14px] font-medium tracking-wide text-primary">{meal.label}</div>
                    <div className={`font-(family-name:--font-jetbrains-mono) text-[12px] font-medium text-on-surface-variant ${!meal.filled ? 'italic' : ''}`}>{meal.name}</div>
                  </div>
                  {meal.cals ? (
                    <span className="font-(family-name:--font-jetbrains-mono) text-[12px] font-medium text-on-surface-variant">{meal.cals} kcal</span>
                  ) : (
                    <PlusCircle size={16} className="text-primary-fixed" />
                  )}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Card 4: Pantry Alert — col-span-6 */}
          <BentoCard className="md:col-span-6 flex flex-col" delay={0.3}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-error" />
                <h3 className="font-(family-name:--font-jetbrains-mono) text-[14px] font-medium tracking-wide text-on-surface-variant">
                  Pantry Alert
                </h3>
              </div>
              <span className="bg-error-container text-on-error-container px-2 py-1 rounded-md font-(family-name:--font-jetbrains-mono) text-[12px] font-medium">
                3 Missing
              </span>
            </div>
            <p className="text-[16px] leading-6 text-on-surface-variant mb-3">
              You need these for your planned meals:
            </p>
            <ul className="flex flex-col gap-2">
              {pantryItems.map((item) => (
                <li key={item.id} className="flex items-center gap-3 bg-surface-container-low p-3 rounded-lg">
                  <input
                    id={item.id}
                    type="checkbox"
                    className="w-5 h-5 rounded border-primary-fixed text-primary focus:ring-primary bg-white cursor-pointer"
                  />
                  <label htmlFor={item.id} className="font-(family-name:--font-inter) text-[16px] text-primary cursor-pointer grow">
                    {item.name}
                  </label>
                  <span className="font-(family-name:--font-jetbrains-mono) text-[12px] text-on-surface-variant bg-surface px-2 py-1 rounded">
                    {item.category}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/grocery">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="mt-4 w-full py-2 border border-primary text-primary rounded-lg font-(family-name:--font-jetbrains-mono) text-[14px] font-medium hover:bg-secondary-fixed transition-colors flex items-center justify-center gap-2"
              >
                Add to Grocery List
                <ChevronRight size={14} />
              </motion.button>
            </Link>
          </BentoCard>

        </div>
      </section>
    </div>
  );
}
