'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart, Timer, SlidersHorizontal, ArrowUpDown, ChevronDown } from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const filterChips = ['All Recipes', 'Under 30 Mins', 'High Protein', 'Vegan', 'Meal Prep'];

const recipes = [
  {
    id: 1,
    title: 'Miso-Glazed Salmon Power Bowl',
    subtitle: 'A nutrient-dense powerhouse featuring wild-caught salmon, ancient grains, and a savory umami dressing.',
    category: 'Featured',
    tag: 'High Protein',
    time: '25m',
    featured: true,
    liked: false,
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80',
  },
  {
    id: 2,
    title: 'Matcha Focus Bowl',
    subtitle: '',
    category: 'Breakfast',
    tag: '',
    time: '10m',
    featured: false,
    liked: false,
    img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80',
  },
  {
    id: 3,
    title: 'Elevated Avocado Toast',
    subtitle: '',
    category: 'Lunch',
    tag: '',
    time: '15m',
    featured: false,
    liked: true,
    img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&q=80',
  },
  {
    id: 4,
    title: 'Spicy Tonkotsu Ramen',
    subtitle: '',
    category: 'Dinner',
    tag: '',
    time: '45m',
    featured: false,
    liked: false,
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
  },
];

// ─── Recipe Card ──────────────────────────────────────────────────────────────
function RecipeCard({ recipe, index }: { recipe: typeof recipes[0]; index: number }) {
  const [liked, setLiked] = useState(recipe.liked);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`
        relative overflow-hidden rounded-xl cursor-pointer group
        border border-outline-variant/20
        bg-surface-container
        transition-all duration-300
        hover:border-primary/30
        hover:shadow-[0_8px_30px_rgba(26,60,52,0.12)]
        dark:hover:shadow-[0_8px_30px_rgba(26,60,52,0.35)]
        ${recipe.featured ? 'md:col-span-2 row-span-1' : 'col-span-1 row-span-1'}
      `}
      style={{ height: '320px' }}
    >
      {/* Background image */}
      <img
        src={recipe.img}
        alt={recipe.title}
        className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-500"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/50 to-transparent" />

      {/* Top-right badges */}
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        {/* Time badge */}
        <span className="
          flex items-center gap-1
          bg-surface/80 backdrop-blur-sm
          border border-outline-variant/30
          text-on-surface
          px-2 py-1 rounded-lg
          font-(family-name:--font-jetbrains-mono) text-[12px]
        ">
          <Timer size={12} /> {recipe.time}
        </span>
        {/* Like button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => { e.stopPropagation(); setLiked(v => !v); }}
          className="
            bg-surface/80 backdrop-blur-sm
            border border-outline-variant/30
            p-1.5 rounded-lg
            transition-colors
          "
        >
          <Heart
            size={15}
            className={liked ? 'text-error fill-error' : 'text-on-surface-variant hover:text-error transition-colors'}
          />
        </motion.button>
      </div>

      {/* Bottom text content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-tertiary">
            {recipe.category}
          </span>
          {recipe.tag && (
            <span className="font-(family-name:--font-jetbrains-mono) text-[11px] text-on-surface-variant px-2 border-l border-outline-variant/40">
              {recipe.tag}
            </span>
          )}
        </div>
        <h2 className={`
          font-(family-name:--font-manrope) font-semibold leading-tight
          text-on-surface group-hover:text-primary transition-colors duration-200
          ${recipe.featured ? 'text-[22px] md:text-[26px]' : 'text-[17px]'}
        `}>
          {recipe.title}
        </h2>
        {recipe.featured && recipe.subtitle && (
          <p className="font-(family-name:--font-inter) text-[14px] text-on-surface-variant line-clamp-2 max-w-xl mt-1">
            {recipe.subtitle}
          </p>
        )}
      </div>
    </motion.article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RecipesPage() {
  const [activeChip, setActiveChip] = useState('All Recipes');

  return (
    <div className="flex flex-col gap-8 md:gap-10">

      {/* ══════════════════════════════════════════════
          SECTION 1 — Header & Search
      ══════════════════════════════════════════════ */}
      <section className="flex flex-col gap-5">

        {/* Title row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="font-(family-name:--font-manrope) text-[30px] md:text-[40px] font-bold tracking-tight text-primary leading-tight">
              Discover Recipes
            </h1>
            <p className="font-(family-name:--font-inter) text-[16px] md:text-[18px] text-on-surface-variant max-w-2xl mt-2">
              Explore a curated collection of high-performance meals designed to fuel your day. Filter by prep time, dietary needs, or primary ingredients.
            </p>
          </motion.div>

          {/* Filter & Sort buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex gap-3 shrink-0"
          >
            <button className="
              flex items-center gap-2 px-4 py-2 rounded-full
              bg-surface-container border border-outline-variant/30
              font-(family-name:--font-jetbrains-mono) text-[13px] text-primary
              hover:border-primary/50 hover:bg-surface-container-high
              transition-all
            ">
              <SlidersHorizontal size={14} />
              Filters
            </button>
            <button className="
              flex items-center gap-2 px-4 py-2 rounded-full
              bg-surface-container border border-outline-variant/30
              font-(family-name:--font-jetbrains-mono) text-[13px] text-primary
              hover:border-primary/50 hover:bg-surface-container-high
              transition-all
            ">
              <ArrowUpDown size={14} />
              Sort
            </button>
          </motion.div>
        </div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="relative w-full max-w-3xl"
        >
          <input
            type="text"
            placeholder="Search for recipes, ingredients, or cuisines..."
            className="
              w-full
              bg-surface-container-low border border-outline-variant
              text-on-surface placeholder:text-on-surface-variant/60
              rounded-full py-3 pl-5 pr-5
              font-(family-name:--font-inter) text-[15px]
              focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary
              transition-all
            "
          />
        </motion.div>

        {/* Quick filter chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="flex flex-wrap gap-2"
        >
          {filterChips.map((chip) => (
            <motion.button
              key={chip}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveChip(chip)}
              className={`
                px-3.5 py-1.5 rounded-full
                font-(family-name:--font-jetbrains-mono) text-[12px] font-medium
                transition-all
                ${activeChip === chip
                  ? 'bg-primary-container text-on-primary-container border border-primary/30'
                  : 'bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary/40'
                }
              `}
            >
              {chip}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════
          SECTION 2 — Recipe Bento Grid
          Layout: Featured card = md:col-span-2
                  Standard cards = col-span-1
      ══════════════════════════════════════════════ */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[320px]">
        {recipes.map((recipe, i) => (
          <RecipeCard key={recipe.id} recipe={recipe} index={i} />
        ))}

        {/* Create Custom Recipe card */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: recipes.length * 0.07 }}
          className="
            col-span-1
            relative rounded-xl overflow-hidden cursor-pointer group
            border border-dashed border-outline-variant/40
            bg-surface-container
            hover:bg-surface-container-high hover:border-primary/50
            flex flex-col items-center justify-center gap-4
            transition-all duration-300
          "
        >
          <div className="
            w-14 h-14 rounded-full flex items-center justify-center
            bg-surface-container-high
            group-hover:bg-primary-container
            transition-colors
          ">
            <span className="text-2xl text-outline-variant group-hover:text-primary transition-colors">+</span>
          </div>
          <p className="font-(family-name:--font-jetbrains-mono) text-[13px] font-medium text-on-surface-variant group-hover:text-primary transition-colors">
            Create Custom Recipe
          </p>
        </motion.article>
      </section>

      {/* ══════════════════════════════════════════════
          Load More
      ══════════════════════════════════════════════ */}
      <div className="flex justify-center">
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="
            flex items-center gap-2
            border border-primary text-primary
            px-6 py-3 rounded-full
            font-(family-name:--font-jetbrains-mono) text-[13px] font-medium
            hover:bg-primary/10
            transition-colors
          "
        >
          Load More
          <ChevronDown size={15} />
        </motion.button>
      </div>
    </div>
  );
}
