'use client';

import { useState } from 'react';
import { useRestaurantSearch } from '@/hooks/useFood';
import Link from 'next/link';

export default function RestaurantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data, isLoading, isError, error } = useRestaurantSearch(query);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setQuery(searchTerm.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <div className="max-w-7xl mx-auto mt-8">
        <header className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Restaurant Menu Items</h1>
            <p className="text-foreground/70">Find dishes from your favorite restaurant chains</p>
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
            placeholder="Search for Big Mac, Whopper, Taco..."
            className="flex-1 px-6 py-4 rounded-full border border-border bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-dish-green transition-all"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-dish-green text-white font-semibold rounded-full hover:bg-dish-green-light transition-colors shadow-md"
          >
            Search
          </button>
        </form>

        {!query && !isLoading && (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-3xl border border-border shadow-sm">
            <div className="text-6xl mb-6">🏪</div>
            <h2 className="text-2xl font-bold mb-2">Find Restaurant Menus</h2>
            <p className="text-foreground/70 max-w-md mb-8">Search for any fast food or restaurant chain dish, or try a quick suggestion:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Starbucks', 'McDonalds', 'Taco Bell', 'Chipotle', 'Burger King'].map(item => (
                <button
                  key={item}
                  onClick={() => { setSearchTerm(item); setQuery(item); }}
                  className="px-6 py-3 bg-muted hover:bg-dish-green hover:text-white rounded-full font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dish-green"></div>
          </div>
        )}

        {isError && (
          <div className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200">
            <h3 className="font-bold mb-1">Error fetching menu items</h3>
            <p>{error instanceof Error ? error.message : 'Unknown error'}</p>
          </div>
        )}

        {query && data && data.menuItems && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.menuItems.map((item) => (
              <div key={item.id} className="bg-card text-card-foreground rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                <div className="relative h-48 bg-white overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-dish-green/10 text-dish-green text-[10px] font-extrabold uppercase tracking-widest w-fit mb-3">
                    {item.restaurantChain}
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2 leading-snug" title={item.title}>
                    {item.title}
                  </h3>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
                    <span className="text-sm text-foreground/60 font-medium flex items-center gap-2">
                      🍽️ {item.readableServingSize || '1 serving'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {data.menuItems.length === 0 && (
              <div className="col-span-full text-center py-20 text-foreground/50">
                No menu items found for "{query}". Try a different search!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
