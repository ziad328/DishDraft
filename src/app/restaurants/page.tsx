'use client';

import { useState } from 'react';
import { useRestaurantSearch } from '@/hooks/useFood';
import Link from 'next/link';

export default function RestaurantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('burger');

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

        {data && data.menuItems && (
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
                  <div className="text-xs font-bold text-dish-green uppercase tracking-widest mb-1">
                    {item.restaurantChain}
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2" title={item.title}>
                    {item.title}
                  </h3>
                  
                  {item.readableServingSize && (
                    <div className="mt-auto pt-4 text-sm text-foreground/60">
                      Serving size: {item.readableServingSize}
                    </div>
                  )}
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
