'use client';

import { useState } from 'react';
import { useRecipeSearch } from '@/hooks/useRecipes';
import Link from 'next/link';

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('pasta'); // Default search

  const { data, isLoading, isError, error } = useRecipeSearch(query, {
    number: '12',
    addRecipeNutrition: 'true',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(searchTerm);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Explore Recipes</h1>
            <p className="text-foreground/70">Find your next meal using Spoonacular API</p>
          </div>
          <Link href="/">
            <button className="px-4 py-2 border border-border rounded-full hover:bg-muted transition-colors">
              Back Home
            </button>
          </Link>
        </header>

        <form onSubmit={handleSearch} className="mb-12 flex gap-4 max-w-2xl">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for pasta, chicken, vegan..."
            className="flex-1 px-6 py-4 rounded-full border border-border bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-dish-green transition-all"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-dish-green text-white font-semibold rounded-full hover:bg-dish-green-light transition-colors shadow-md"
          >
            Search
          </button>
        </form>

        <div className="flex gap-2 flex-wrap mb-12">
          {['Under 15m', 'Vegan', 'High Protein', 'Keto', 'Gluten Free'].map((tag) => (
            <button 
              key={tag}
              onClick={() => { setSearchTerm(tag); setQuery(tag); }}
              className="px-4 py-2 bg-muted text-foreground/70 rounded-full text-sm font-medium hover:bg-dish-green hover:text-white transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dish-green"></div>
          </div>
        )}

        {isError && (
          <div className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200">
            <h3 className="font-bold mb-1">Error fetching recipes</h3>
            <p>{error instanceof Error ? error.message : 'Unknown error'}</p>
          </div>
        )}

        {data && data.results && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {data.results.map((recipe) => (
              <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                <div className="bg-card text-card-foreground rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group h-full cursor-pointer flex flex-col">
                  <div className="relative h-48 overflow-hidden bg-muted shrink-0">
                    {/* Note: In a real app we'd use next/image with configured domains, but img is fine for this POC */}
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2" title={recipe.title}>
                        {recipe.title}
                      </h3>
                      
                      {recipe.nutrition && recipe.nutrition.nutrients && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {recipe.nutrition.nutrients
                            .filter(n => ['Calories', 'Protein', 'Carbohydrates'].includes(n.name))
                            .map(n => (
                              <span key={n.name} className="px-2 py-1 bg-muted rounded-md text-xs font-medium">
                                {n.amount}{n.unit} {n.name.substring(0, 4)}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <span className="text-dish-green font-semibold text-sm group-hover:text-dish-green-light transition-colors">
                        View Recipe &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
            
            {data.results.length === 0 && (
              <div className="col-span-full text-center py-20 text-foreground/50">
                No recipes found for "{query}". Try a different search!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
