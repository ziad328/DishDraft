'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ChefHat, Calendar, ShoppingCart, Store } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Recipes', href: '/recipes', icon: ChefHat },
  { name: 'Meal Plan', href: '/meal-planner', icon: Calendar },
  { name: 'Grocery', href: '/grocery', icon: ShoppingCart },
  { name: 'Restaurants', href: '/restaurants', icon: Store },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className="hidden md:flex flex-col w-56 bg-card border-r border-border h-screen sticky top-0 p-6 z-50">
        <Link href="/">
          <div className="text-3xl font-extrabold tracking-tighter text-foreground mb-12">
            Dish<span className="text-dish-green-light">Draft</span>
          </div>
        </Link>

        <nav className="flex-1 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? 'bg-dish-green/10 text-dish-green font-bold' 
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-dish-green' : 'text-foreground/50'} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center font-bold text-foreground/50">
              U
            </div>
            <div className="text-sm">
              <p className="font-bold">Guest User</p>
              <p className="text-foreground/50 text-xs">Local Storage Mode</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 pb-24 md:pb-0 overflow-x-hidden">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar (hidden on desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around items-center p-3 z-50 safe-area-bottom">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                isActive ? 'text-dish-green' : 'text-foreground/60'
              }`}
            >
              <Icon size={24} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

    </div>
  );
}
