'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ChevronLeft, ChevronRight, RefreshCw, Save, GripVertical } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
type MealEntry = { name: string; cals: string; img: string } | null;
type MealRow = 'Breakfast' | 'Lunch' | 'Dinner';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const days = [
  { short: 'Mon', date: 16, isToday: false },
  { short: 'Tue', date: 17, isToday: false },
  { short: 'Wed', date: 18, isToday: true },
  { short: 'Thu', date: 19, isToday: false },
  { short: 'Fri', date: 20, isToday: false },
  { short: 'Sat', date: 21, isToday: false },
  { short: 'Sun', date: 22, isToday: false },
];

const mealGrid: Record<MealRow, MealEntry[]> = {
  Breakfast: [
    { name: 'Avocado Toast',  cals: '320 cal', img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=70' },
    null,
    { name: 'Smoothie Bowl', cals: '410 cal', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=70' },
    null, null, null, null,
  ],
  Lunch: [null, null, null, null, null, null, null],
  Dinner: [
    { name: 'Grilled Salmon', cals: '580 cal', img: 'https://images.unsplash.com/photo-1485921325833-c519793a4bfc?w=400&q=70' },
    null, null, null, null, null, null,
  ],
};

const macros = [
  { label: 'Calories', val: '2,150', target: '2,400 kcal', pct: 90, bar: 'bg-primary',             text: 'text-primary'             },
  { label: 'Protein',  val: '145',   target: '160g',       pct: 90, bar: 'bg-secondary',           text: 'text-secondary'           },
  { label: 'Carbs',    val: '210',   target: '250g',       pct: 84, bar: 'bg-tertiary',            text: 'text-tertiary'            },
  { label: 'Fats',     val: '58',    target: '75g',        pct: 77, bar: 'bg-on-surface-variant',  text: 'text-on-surface-variant'  },
];

const suggestions = [
  { name: 'Avocado Toast',       cals: '320 kcal', img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=96&q=70'  },
  { name: 'Berry Smoothie Bowl', cals: '410 kcal', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=96&q=70' },
  { name: 'Grilled Salmon',      cals: '580 kcal', img: 'https://images.unsplash.com/photo-1485921325833-c519793a4bfc?w=96&q=70' },
];

// ─── Meal Cell ────────────────────────────────────────────────────────────────
function MealCell({ entry, animDelay }: { entry: MealEntry; animDelay: number }) {
  if (!entry) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: animDelay, duration: 0.25 }}
        className="
          h-32 rounded-2xl flex items-center justify-center
          border border-dashed border-outline-variant/40
          bg-surface-container-lowest
          hover:bg-surface-container-low hover:border-primary/50
          transition-all duration-200 cursor-pointer group
        "
      >
        <Plus size={26} className="text-outline-variant group-hover:text-primary transition-colors" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: animDelay, duration: 0.25 }}
      className="
        relative h-32 rounded-2xl overflow-hidden
        bg-surface-container-low
        cursor-pointer group
        hover:ring-2 hover:ring-primary/40
        transition-all duration-200
      "
    >
      <img
        src={entry.img}
        alt={entry.name}
        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
      />
      <div className="absolute inset-0 bg-linear-to-t from-surface/95 via-surface/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-2 z-10">
        <p className="font-(family-name:--font-jetbrains-mono) text-[13px] font-medium text-on-surface leading-tight truncate">
          {entry.name}
        </p>
        <p className="font-(family-name:--font-jetbrains-mono) text-[12px] text-primary">
          {entry.cals}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MealPlannerPage() {
  const mealRows: MealRow[] = ['Breakfast', 'Lunch', 'Dinner'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* ══════════════════════════════════════════════
          LEFT SIDEBAR  — col-span-3
      ══════════════════════════════════════════════ */}
      <aside className="lg:col-span-3 flex flex-col gap-5">

        {/* ── Card: Weekly Target Macros ── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="
            bg-surface-container border border-outline-variant/20
            rounded-4xl p-6
            flex flex-col gap-5
            hover:border-primary/30 hover:shadow-[0_0_24px_rgba(26,60,52,0.15)]
            dark:hover:shadow-[0_0_24px_rgba(26,60,52,0.4)]
            transition-all duration-300
          "
        >
          <div>
            <h2 className="font-(family-name:--font-manrope) text-[22px] font-semibold leading-7 text-on-surface">
              Weekly Target
            </h2>
            <p className="font-(family-name:--font-inter) text-[15px] leading-5 text-on-surface-variant mt-1">
              Averages based on planned meals.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {macros.map((m, i) => (
              <div key={m.label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-(family-name:--font-jetbrains-mono) text-[13px] font-medium tracking-wide text-on-surface">
                    {m.label}
                  </span>
                  <span className={`font-(family-name:--font-jetbrains-mono) text-[12px] font-medium ${m.text}`}>
                    {m.val} / {m.target}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
                    className={`h-full ${m.bar} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Card: Quick Add ── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
          className="
            bg-surface-container border border-outline-variant/20
            rounded-4xl p-6
            flex flex-col gap-4 grow
            hover:border-primary/30 hover:shadow-[0_0_24px_rgba(26,60,52,0.15)]
            dark:hover:shadow-[0_0_24px_rgba(26,60,52,0.4)]
            transition-all duration-300
          "
        >
          <h3 className="font-(family-name:--font-manrope) text-[18px] font-semibold text-on-surface">
            Quick Add
          </h3>

          {/* Search */}
          <input
            type="text"
            placeholder="Search saved..."
            className="
              w-full bg-surface-container-low
              border border-outline-variant/30 rounded-lg
              py-2 px-3
              font-(family-name:--font-inter) text-[14px] text-on-surface
              placeholder:text-on-surface-variant/60
              focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary
              transition-all
            "
          />

          {/* Suggestion items */}
          <div className="flex flex-col gap-1 overflow-y-auto" style={{ maxHeight: '320px' }}>
            {suggestions.map((s) => (
              <div
                key={s.name}
                className="
                  flex items-center gap-3 p-2 rounded-xl
                  hover:bg-surface-container-high
                  border border-transparent hover:border-outline-variant/20
                  cursor-grab active:cursor-grabbing
                  transition-colors group
                "
              >
                <div className="h-11 w-11 rounded-lg overflow-hidden shrink-0">
                  <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
                </div>
                <div className="grow min-w-0">
                  <p className="font-(family-name:--font-jetbrains-mono) text-[13px] font-medium text-on-surface leading-tight truncate">
                    {s.name}
                  </p>
                  <p className="font-(family-name:--font-jetbrains-mono) text-[12px] text-on-surface-variant">
                    {s.cals}
                  </p>
                </div>
                <GripVertical size={16} className="text-outline group-hover:text-primary transition-colors shrink-0" />
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="
              mt-auto w-full
              border border-outline-variant hover:border-primary hover:text-primary
              text-on-surface-variant
              font-(family-name:--font-jetbrains-mono) text-[13px] font-medium
              py-2.5 rounded-xl
              transition-all flex items-center justify-center gap-2
            "
          >
            <Plus size={15} />
            Add Custom Food
          </motion.button>
        </motion.div>
      </aside>

      {/* ══════════════════════════════════════════════
          RIGHT — Calendar  — col-span-9
      ══════════════════════════════════════════════ */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
        className="
          lg:col-span-9
          bg-surface-container border border-outline-variant/20
          rounded-4xl p-5 md:p-7
          flex flex-col gap-5
        "
      >
        {/* ── Header Controls ── */}
        <div className="flex flex-wrap justify-between items-center gap-4">
          {/* Week navigator */}
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <h2 className="font-(family-name:--font-manrope) text-[26px] md:text-[30px] font-bold tracking-tight text-on-surface">
              Oct 16 – 22
            </h2>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="
                px-4 py-2 rounded-lg
                bg-surface-container-low border border-outline-variant/30 hover:border-primary
                text-on-surface
                font-(family-name:--font-jetbrains-mono) text-[13px] font-medium
                transition-all flex items-center gap-2
              "
            >
              <RefreshCw size={13} />
              Generate
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="
                px-4 py-2 rounded-lg
                bg-primary-container hover:bg-primary
                text-on-primary-container hover:text-on-primary
                font-(family-name:--font-jetbrains-mono) text-[13px] font-bold
                transition-all flex items-center gap-2
              "
            >
              <Save size={13} />
              Save Plan
            </motion.button>
          </div>
        </div>

        {/* ── Calendar Grid ── */}
        <div className="overflow-x-auto pb-1">
          <div
            className="min-w-180 grid gap-2.5"
            style={{ gridTemplateColumns: '72px repeat(7, 1fr)' }}
          >
            {/* Day headers — first row */}
            <div /> {/* empty corner cell */}
            {days.map((d) => (
              <div
                key={d.date}
                className={`
                  text-center pb-2.5 relative
                  border-b ${d.isToday ? 'border-primary' : 'border-outline-variant/20'}
                `}
              >
                <p className={`
                  font-(family-name:--font-jetbrains-mono) text-[11px] font-medium uppercase tracking-widest
                  ${d.isToday ? 'text-primary' : 'text-on-surface-variant'}
                `}>
                  {d.short}
                </p>
                <p className={`
                  font-(family-name:--font-manrope) text-[22px] font-semibold
                  ${d.isToday ? 'text-primary' : 'text-on-surface'}
                `}>
                  {d.date}
                </p>
                {d.isToday && (
                  <div className="absolute -bottom-px left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-t-full" />
                )}
              </div>
            ))}

            {/* Meal rows */}
            {mealRows.map((row, ri) => (
              <React.Fragment key={row}>
                {/* Row label */}
                <div className="flex items-center justify-end pr-3 border-r border-outline-variant/20 h-32">
                  <span
                    className="font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-wider text-on-surface-variant whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {row}
                  </span>
                </div>
                {/* 7 day cells */}
                {days.map((d, di) => (
                  <MealCell
                    key={`${row}-${d.date}`}
                    entry={mealGrid[row][di]}
                    animDelay={ri * 0.06 + di * 0.03}
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
