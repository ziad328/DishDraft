'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, TriangleAlert, ShoppingCart, Filter, MoreVertical } from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────
type GroceryItem = { id: string; name: string; category: string; checked: boolean };

const urgentItems: GroceryItem[] = [
  { id: 'u1', name: 'Almond Milk',    category: 'Dairy Alt', checked: false },
  { id: 'u2', name: 'Olive Oil',      category: 'Pantry',    checked: false },
  { id: 'u3', name: 'Fresh Spinach',  category: 'Produce',   checked: false },
];

const staplesItems: GroceryItem[] = [
  { id: 's1', name: 'Eggs (Dozen)',      category: 'Protein',  checked: true  },
  { id: 's2', name: 'Sourdough Bread',   category: 'Bakery',   checked: false },
  { id: 's3', name: 'Avocados',          category: 'Produce',  checked: false },
  { id: 's4', name: 'Coffee Beans',      category: 'Pantry',   checked: true  },
];

type PantryItem = { name: string; category: string; level: string; pct: number; status: 'good' | 'low' | 'full' };
const pantryInventory: PantryItem[] = [
  { name: 'Quinoa',                category: 'Grains',  level: 'Good (75%)',  pct: 75,  status: 'good' },
  { name: 'Black Beans (Canned)',  category: 'Canned',  level: 'Low (25%)',   pct: 25,  status: 'low'  },
  { name: 'Jasmine Rice',          category: 'Grains',  level: 'Full (100%)', pct: 100, status: 'full' },
  { name: 'Chickpeas',             category: 'Canned',  level: 'Good (60%)',  pct: 60,  status: 'good' },
  { name: 'Oat Flour',             category: 'Baking',  level: 'Low (15%)',   pct: 15,  status: 'low'  },
];

const suggested = ['Garlic', 'Onions', 'Butter', 'Lemon', 'Tomatoes'];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function statusColor(s: PantryItem['status']) {
  if (s === 'low')  return 'bg-error text-error';
  if (s === 'full') return 'bg-primary text-primary';
  return 'bg-primary text-on-surface-variant';
}
function barColor(s: PantryItem['status']) {
  if (s === 'low')  return 'bg-error';
  if (s === 'full') return 'bg-primary';
  return 'bg-primary';
}
function statusText(s: PantryItem['status']) {
  if (s === 'low')  return 'text-error';
  return 'text-on-surface-variant';
}

// ─── Checklist Item ───────────────────────────────────────────────────────────
function CheckItem({ item, onToggle }: { item: GroceryItem; onToggle: () => void }) {
  return (
    <motion.li
      layout
      className="
        group flex items-center justify-between
        p-3 rounded-xl
        hover:bg-surface-container-high
        border border-transparent hover:border-outline-variant/15
        transition-all cursor-pointer
      "
      onClick={onToggle}
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ scale: item.checked ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.2 }}
          className={`
            w-5 h-5 rounded flex items-center justify-center shrink-0
            border-2 transition-colors cursor-pointer
            ${item.checked
              ? 'bg-primary border-primary'
              : 'border-outline-variant bg-surface-container-lowest'
            }
          `}
        >
          {item.checked && (
            <svg className="w-3 h-3 text-on-primary" viewBox="0 0 12 12" fill="none">
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </motion.div>
        <span className={`
          font-(family-name:--font-inter) text-[15px] select-none transition-all
          ${item.checked ? 'line-through text-on-surface-variant' : 'text-on-surface'}
        `}>
          {item.name}
        </span>
      </div>
      <span className="font-(family-name:--font-jetbrains-mono) text-[12px] text-outline-variant group-hover:text-on-surface-variant transition-colors">
        {item.category}
      </span>
    </motion.li>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function GroceryPage() {
  const [urgent, setUrgent]   = useState(urgentItems);
  const [staples, setStaples] = useState(staplesItems);

  const toggle = (
    list: GroceryItem[],
    setList: React.Dispatch<React.SetStateAction<GroceryItem[]>>,
    id: string,
  ) => setList(list.map(i => i.id === id ? { ...i, checked: !i.checked } : i));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* ══════════════════════════════════════════════
          LEFT — col-span-8
      ══════════════════════════════════════════════ */}
      <div className="lg:col-span-8 flex flex-col gap-6">

        {/* Page title + CTA */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-between items-end gap-4"
        >
          <div>
            <h1 className="font-(family-name:--font-manrope) text-[30px] md:text-[38px] font-bold tracking-tight text-on-surface leading-tight">
              Grocery &amp; Pantry
            </h1>
            <p className="font-(family-name:--font-inter) text-[16px] text-on-surface-variant mt-1">
              Manage your inventory and plan your next run.
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="
              flex items-center gap-2
              bg-primary text-on-primary
              px-5 py-2.5 rounded-xl
              font-(family-name:--font-jetbrains-mono) text-[13px] font-medium
              hover:bg-primary/90 transition-colors
              shadow-[0_0_20px_rgba(170,206,195,0.15)]
              dark:shadow-[0_0_20px_rgba(170,206,195,0.2)]
            "
          >
            <Plus size={16} />
            Add Item
          </motion.button>
        </motion.div>

        {/* ── Bento-style checklist grid (2 cols) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Card: Urgent Restock */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="
              bg-surface-container-low border border-outline-variant/20
              rounded-2xl p-5 flex flex-col gap-1
            "
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="
                font-(family-name:--font-manrope) text-[18px] font-semibold
                text-error flex items-center gap-2
              ">
                <TriangleAlert size={18} />
                Urgent Restock
              </h2>
              <span className="
                bg-error-container text-on-error-container
                font-(family-name:--font-jetbrains-mono) text-[11px] font-medium
                px-2.5 py-1 rounded-full
              ">
                {urgent.filter(i => !i.checked).length} Items
              </span>
            </div>
            <ul className="flex flex-col gap-0.5">
              {urgent.map(item => (
                <CheckItem key={item.id} item={item} onToggle={() => toggle(urgent, setUrgent, item.id)} />
              ))}
            </ul>
          </motion.div>

          {/* Card: Weekly Staples */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="
              bg-surface-container-low border border-outline-variant/20
              rounded-2xl p-5 flex flex-col gap-1
            "
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="
                font-(family-name:--font-manrope) text-[18px] font-semibold
                text-primary flex items-center gap-2
              ">
                <ShoppingCart size={18} />
                Weekly Staples
              </h2>
              <span className="
                bg-primary-container text-on-primary-container
                font-(family-name:--font-jetbrains-mono) text-[11px] font-medium
                px-2.5 py-1 rounded-full
              ">
                {staples.filter(i => i.checked).length}/{staples.length} done
              </span>
            </div>
            <ul className="flex flex-col gap-0.5">
              {staples.map(item => (
                <CheckItem key={item.id} item={item} onToggle={() => toggle(staples, setStaples, item.id)} />
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ── Pantry Inventory Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="
            bg-surface-container-low border border-outline-variant/20
            rounded-2xl overflow-hidden
          "
        >
          {/* Table header bar */}
          <div className="
            flex justify-between items-center
            px-6 py-4
            border-b border-outline-variant/15
            bg-surface-container/50
          ">
            <h2 className="font-(family-name:--font-manrope) text-[18px] font-semibold text-on-surface">
              Pantry Inventory
            </h2>
            <button className="
              flex items-center gap-1.5
              bg-surface-container-high text-on-surface-variant
              font-(family-name:--font-jetbrains-mono) text-[12px]
              px-3 py-1.5 rounded-full
              hover:bg-surface-variant transition-colors cursor-pointer
            ">
              <Filter size={13} />
              Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/15">
                  <th className="p-4 pl-6 font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-on-surface-variant">
                    Item Name
                  </th>
                  <th className="p-4 font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-on-surface-variant">
                    Category
                  </th>
                  <th className="p-4 font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-on-surface-variant">
                    Stock Level
                  </th>
                  <th className="p-4 pr-6 font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-on-surface-variant text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {pantryInventory.map((item) => (
                  <tr
                    key={item.name}
                    className="hover:bg-surface-container-high/50 transition-colors"
                  >
                    {/* Name */}
                    <td className="p-4 pl-6 font-(family-name:--font-inter) text-[15px] text-on-surface">
                      {item.name}
                    </td>
                    {/* Category chip */}
                    <td className="p-4">
                      <span className="
                        bg-tertiary-container/40 text-tertiary
                        font-(family-name:--font-jetbrains-mono) text-[11px] font-medium
                        px-2 py-1 rounded-md
                      ">
                        {item.category}
                      </span>
                    </td>
                    {/* Stock bar */}
                    <td className="p-4">
                      <div className="w-28 h-1.5 bg-surface-container-highest rounded-full overflow-hidden mb-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.pct}%` }}
                          transition={{ duration: 0.8, delay: 0.4 }}
                          className={`h-full ${barColor(item.status)} rounded-full`}
                        />
                      </div>
                      <span className={`font-(family-name:--font-jetbrains-mono) text-[12px] ${statusText(item.status)}`}>
                        {item.level}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="p-4 pr-6 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-lg hover:bg-surface-container-high">
                        <MoreVertical size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════
          RIGHT — col-span-4
      ══════════════════════════════════════════════ */}
      <div className="lg:col-span-4 flex flex-col gap-5">

        {/* Card: Quick Add Widget */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="
            bg-surface-container border border-outline-variant/20
            rounded-2xl p-5
          "
        >
          <h3 className="font-(family-name:--font-manrope) text-[18px] font-semibold text-on-surface mb-4">
            Quick Add
          </h3>

          {/* Input */}
          <div className="relative mb-5">
            <input
              type="text"
              placeholder="e.g. Tomatoes, Pasta..."
              className="
                w-full
                bg-surface-container-low border border-outline-variant/30
                rounded-xl py-3 px-4
                font-(family-name:--font-inter) text-[14px] text-on-surface
                placeholder:text-on-surface-variant/60
                focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary
                transition-all pr-12
              "
            />
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="
                absolute right-2 top-1/2 -translate-y-1/2
                bg-primary-container text-on-primary-container
                p-1.5 rounded-lg
                hover:bg-primary hover:text-on-primary
                transition-colors
              "
            >
              <Plus size={16} />
            </motion.button>
          </div>

          {/* Suggested chips */}
          <p className="font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-on-surface-variant mb-2.5">
            Suggested
          </p>
          <div className="flex flex-wrap gap-2">
            {suggested.map((s) => (
              <motion.button
                key={s}
                whileTap={{ scale: 0.92 }}
                className="
                  flex items-center gap-1
                  bg-surface-container-high border border-outline-variant/20
                  hover:border-primary/50 hover:text-primary
                  text-on-surface
                  font-(family-name:--font-jetbrains-mono) text-[12px]
                  px-3 py-1.5 rounded-full
                  transition-all
                "
              >
                <Plus size={11} />
                {s}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Card: Recipe Match Visual */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.18 }}
          className="relative rounded-2xl overflow-hidden h-64 border border-outline-variant/20 group cursor-pointer"
        >
          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"
            alt="Green Goddess Bowl"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-surface/95 via-surface/40 to-transparent z-10" />
          {/* Content */}
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <p className="font-(family-name:--font-jetbrains-mono) text-[11px] font-medium tracking-widest uppercase text-primary mb-1">
              Recipe Match
            </p>
            <h3 className="font-(family-name:--font-manrope) text-[20px] font-semibold text-on-surface">
              Green Goddess Bowl
            </h3>
            <p className="font-(family-name:--font-inter) text-[14px] text-on-surface-variant mt-0.5">
              You have 8/10 ingredients
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
