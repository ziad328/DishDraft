'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Search, Utensils, Calendar, ShoppingCart, Info, Store } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Canvas } from '@react-three/fiber';

const KitchenBot = dynamic(() => import('@/components/3d/KitchenBot').then(mod => mod.KitchenBot), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse rounded-3xl"></div>
});

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // For now, redirect to recipes search.
      router.push(`/recipes`);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header / Command Search */}
        <header className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Good morning, Chef! 🧑‍🍳</h1>
            <p className="text-foreground/60">What are we cooking today?</p>
          </div>
          
          <form onSubmit={handleSearch} className="w-full md:w-96 relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-foreground/40" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipes, ingredients..."
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-dish-green transition-all"
            />
          </form>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* 3D Hero Widget */}
          <div className="md:col-span-8 bg-card rounded-3xl overflow-hidden border border-border shadow-sm relative group flex flex-col justify-end p-8 min-h-75">
            <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <KitchenBot />
              </Canvas>
            </div>
            <div className="relative z-10 bg-background/80 backdrop-blur-md p-6 rounded-2xl border border-border max-w-sm">
              <h2 className="text-2xl font-bold mb-2">Pantry Chef is ready.</h2>
              <p className="text-foreground/70 text-sm mb-4">
                Tell me what ingredients you have, and I'll find the perfect recipe.
              </p>
              <Link href="/recipes">
                <button className="px-5 py-2.5 bg-dish-green text-white font-medium rounded-full shadow-md hover:bg-dish-green-light transition-all flex items-center gap-2">
                  <Utensils size={18} />
                  Explore Recipes
                </button>
              </Link>
            </div>
          </div>

          {/* Macro Guesser Widget */}
          <Link href="/nutrition" className="md:col-span-4 bg-amber-50 rounded-3xl border border-amber-100 shadow-sm p-8 hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-amber-100 text-amber-800 p-3 rounded-2xl">
                <Info size={24} />
              </div>
              <div className="text-amber-800/50 group-hover:translate-x-1 transition-transform">
                &rarr;
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Macro Guesser</h3>
              <p className="text-amber-800/80 text-sm">
                Type any dish name to instantly estimate calories, protein, carbs, and fat.
              </p>
            </div>
          </Link>

          {/* Meal Planner Widget */}
          <Link href="/meal-planner" className="md:col-span-4 bg-card rounded-3xl border border-border shadow-sm p-8 hover:border-dish-green transition-all group flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-dish-green/10 text-dish-green p-3 rounded-2xl">
                <Calendar size={24} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Daily Meal Plan</h3>
              <p className="text-foreground/60 text-sm mb-4">
                Generate a 3-meal plan instantly tailored to your diet.
              </p>
              <div className="flex gap-2">
                <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded uppercase text-foreground/50">2000 kcal</span>
                <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded uppercase text-foreground/50">Vegetarian</span>
              </div>
            </div>
          </Link>

          {/* Grocery Widget */}
          <Link href="/grocery" className="md:col-span-4 bg-card rounded-3xl border border-border shadow-sm p-8 hover:border-dish-green transition-all group flex flex-col justify-between">
             <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 text-blue-500 p-3 rounded-2xl">
                <ShoppingCart size={24} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Grocery Finder</h3>
              <p className="text-foreground/60 text-sm">
                Search thousands of packaged foods and grocery items.
              </p>
            </div>
          </Link>

          {/* Restaurants Widget */}
          <Link href="/restaurants" className="md:col-span-4 bg-card rounded-3xl border border-border shadow-sm p-8 hover:border-dish-green transition-all group flex flex-col justify-between">
             <div className="flex justify-between items-start mb-4">
              <div className="bg-rose-50 text-rose-500 p-3 rounded-2xl">
                <Store size={24} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Restaurant Menus</h3>
              <p className="text-foreground/60 text-sm">
                Find dishes and nutrition info from top restaurant chains.
              </p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
