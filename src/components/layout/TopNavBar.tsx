'use client';

import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Settings, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Meal Plan', href: '/meal-planner' },
  { label: 'Grocery', href: '/grocery' },
];

export default function TopNavBar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-md shadow-sm border-b border-outline-variant/20 dark:border-white/5">
      <div className="flex justify-between items-center h-16 px-4 md:px-12 max-w-7xl mx-auto">
        {/* Brand */}
        <Link
          href="/dashboard"
          className="font-(family-name:--font-manrope) text-[24px] font-bold leading-8 text-primary dark:text-primary-fixed"
        >
          DishDraft
        </Link>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`text-[16px] leading-6 font-medium transition-colors pb-1 ${
                  isActive
                    ? 'text-primary dark:text-primary-fixed font-bold border-b-2 border-primary dark:border-primary-fixed'
                    : 'text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Trailing Icons */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            aria-label="notifications"
            className="p-2 text-on-surface-variant hover:bg-surface-container dark:hover:bg-surface-container-high rounded-lg transition-all"
          >
            <Bell size={20} strokeWidth={1.5} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            aria-label="settings"
            className="p-2 text-on-surface-variant hover:bg-surface-container dark:hover:bg-surface-container-high rounded-lg transition-all"
          >
            <Settings size={20} strokeWidth={1.5} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="toggle theme"
            className="p-2 text-on-surface-variant hover:bg-surface-container dark:hover:bg-surface-container-high rounded-lg transition-all"
          >
            {theme === 'dark' ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
          </motion.button>
          {/* Avatar */}
          <div className="h-8 w-8 rounded-full bg-secondary-container ml-2 overflow-hidden cursor-pointer hover:ring-2 ring-primary transition-all">
            <div className="w-full h-full bg-primary-fixed flex items-center justify-center text-primary-container text-sm font-bold">
              A
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

