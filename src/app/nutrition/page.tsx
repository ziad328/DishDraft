'use client';

import { useState } from 'react';
import { useGuessNutrition } from '@/hooks/useRecipes';
import Link from 'next/link';

export default function MacroGuesserPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data: nutrition, isLoading, isError } = useGuessNutrition(query);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setQuery(searchTerm.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans p-8">
      <div className="max-w-4xl mx-auto mt-12">
        
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Macro Guesser</h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Type any dish name (like "Cheeseburger" or "Spaghetti Carbonara") and our AI will estimate its nutritional breakdown instantly.
          </p>
          <div className="mt-8">
            <Link href="/">
              <button className="text-sm font-medium text-foreground/60 hover:text-dish-green transition-colors">
                &larr; Back to Home
              </button>
            </Link>
          </div>
        </header>

        <div className="bg-card border border-border shadow-md rounded-3xl p-8 md:p-12">
          
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-12">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="e.g. Chicken Caesar Salad"
              className="flex-1 px-6 py-4 rounded-full border border-border bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-dish-green text-lg transition-all"
            />
            <button
              type="submit"
              disabled={!searchTerm.trim() || isLoading}
              className="px-10 py-4 bg-dish-green text-white font-semibold rounded-full hover:bg-dish-green-light transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Analyzing...' : 'Guess Macros'}
            </button>
          </form>

          {isError && (
            <div className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-center mb-8">
              We couldn't guess the nutrition for that dish. Please try another one!
            </div>
          )}

          {nutrition && !isLoading && !isError && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Estimated Macros for "{query}"</h2>
                <p className="text-sm text-foreground/50">Based on {nutrition.recipesUsed} similar recipes from our database</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                
                {/* Calories */}
                <div className="bg-muted rounded-2xl p-6 text-center border border-border shadow-sm">
                  <div className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Calories</div>
                  <div className="text-4xl font-black text-dish-green">{nutrition.calories.value}</div>
                  <div className="text-xs text-foreground/40 mt-1">{nutrition.calories.unit}</div>
                </div>

                {/* Protein */}
                <div className="bg-muted rounded-2xl p-6 text-center border border-border shadow-sm">
                  <div className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Protein</div>
                  <div className="text-4xl font-black text-blue-500">{nutrition.protein.value}</div>
                  <div className="text-xs text-foreground/40 mt-1">{nutrition.protein.unit}</div>
                </div>

                {/* Carbs */}
                <div className="bg-muted rounded-2xl p-6 text-center border border-border shadow-sm">
                  <div className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Carbs</div>
                  <div className="text-4xl font-black text-amber-500">{nutrition.carbs.value}</div>
                  <div className="text-xs text-foreground/40 mt-1">{nutrition.carbs.unit}</div>
                </div>

                {/* Fat */}
                <div className="bg-muted rounded-2xl p-6 text-center border border-border shadow-sm">
                  <div className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Fat</div>
                  <div className="text-4xl font-black text-red-400">{nutrition.fat.value}</div>
                  <div className="text-xs text-foreground/40 mt-1">{nutrition.fat.unit}</div>
                </div>

              </div>
            </div>
          )}

          {!nutrition && !isLoading && !isError && (
            <div className="text-center py-12 opacity-40">
              <div className="text-6xl mb-4">🍽️</div>
              <p className="font-medium">Type a dish above to see its macros</p>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
