import { Suspense } from 'react';
import { CanvasWrapper } from '@/components/3d/CanvasWrapper';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden relative font-sans">

      {/* Navigation (Placeholder) */}
      <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="text-2xl font-bold tracking-tighter text-foreground">
          Dish<span className="text-dish-green-light">Draft</span>
        </div>
        <div className="flex gap-6 items-center flex-wrap justify-end">
          <Link href="/grocery" className="font-medium text-foreground/80 hover:text-dish-green transition-colors text-sm">
            Grocery
          </Link>
          <Link href="/restaurants" className="font-medium text-foreground/80 hover:text-dish-green transition-colors text-sm">
            Restaurants
          </Link>
          <Link href="/meal-planner" className="font-medium text-foreground/80 hover:text-dish-green transition-colors text-sm">
            Meal Planner
          </Link>
          <button className="px-5 py-2 font-medium text-foreground hover:text-dish-green-light transition-colors">
            Log In
          </button>
          <button className="px-5 py-2 font-medium bg-dish-green text-white rounded-full hover:bg-dish-green-light transition-colors shadow-sm">
            Get Started
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 h-screen flex flex-col lg:flex-row items-center relative z-10">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 pt-32 lg:pt-0 z-20 flex flex-col justify-center text-center lg:text-left">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
            Master Your <br />
            <span className="text-dish-green-light">Pantry.</span>
          </h1>
          <p className="text-lg lg:text-xl text-foreground opacity-80 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Discover recipes, track nutrition, and plan meals automatically based on what you already have in your kitchen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/nutrition">
              <button className="px-8 py-4 bg-dish-green text-white font-semibold rounded-full hover:bg-dish-green-light transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1">
                Start Cooking Now
              </button>
            </Link>
            <Link href="/recipes">
              <button className="px-8 py-4 bg-white text-dish-green border-2 border-dish-green font-semibold rounded-full hover:bg-gray-50 transition-all shadow-sm">
                Explore Recipes
              </button>
            </Link>
          </div>
        </div>

        {/* Right 3D Canvas */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative mt-12 lg:mt-0">
          <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-background to-transparent w-32 z-10 hidden lg:block" />
          <CanvasWrapper />
        </div>

      </div>

      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-dish-green-light rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-dish-green rounded-full mix-blend-multiply filter blur-[100px] opacity-10 pointer-events-none"></div>

    </main>
  );
}
