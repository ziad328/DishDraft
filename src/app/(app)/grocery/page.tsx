'use client';

import { useState } from 'react';
import { useGrocerySearch } from '@/hooks/useFood';
import Link from 'next/link';

export default function GroceryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data, isLoading, isError, error } = useGrocerySearch(query);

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
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Grocery Products</h1>
            <p className="text-foreground/70">Search for packaged foods and grocery items</p>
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
            placeholder="Search for Oreo, Cereal, Milk..."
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
            <h3 className="font-bold mb-1">Error fetching grocery products</h3>
            <p>{error instanceof Error ? error.message : 'Unknown error'}</p>
          </div>
        )}

        {!query && !isLoading && (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-3xl border border-border shadow-sm">
            <div className="text-6xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
            <p className="text-foreground/70 max-w-md mb-8">Search for any packaged food or grocery item above, or try one of these quick suggestions:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Milk', 'Eggs', 'Bread', 'Pasta', 'Cheese'].map(item => (
                <button
                  key={item}
                  onClick={() => { setSearchTerm(item); setQuery(item); }}
                  className="px-6 py-3 bg-muted hover:bg-dish-green hover:text-white rounded-full font-medium transition-colors"
                >
                  + {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {query && data && data.products && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {data.products.map((product) => (
              <div key={product.id} className="bg-card text-card-foreground rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                <div className="relative h-40 bg-white p-4 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between border-t border-border">
                  <h3 className="font-bold text-sm mb-2 line-clamp-3" title={product.title}>
                    {product.title}
                  </h3>
                  <div className="mt-2 text-xs font-medium text-foreground/50 bg-muted px-2 py-1 rounded w-fit uppercase">
                    Packaged Good
                  </div>
                </div>
              </div>
            ))}
            
            {data.products.length === 0 && (
              <div className="col-span-full text-center py-20 text-foreground/50">
                No grocery products found for "{query}". Try a different search!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
