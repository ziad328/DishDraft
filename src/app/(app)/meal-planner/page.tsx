'use client';

import { useState } from 'react';
import { useGenerateMealPlan } from '@/hooks/useMealPlanner';
import Link from 'next/link';

export default function MealPlannerPage() {
  const [targetCalories, setTargetCalories] = useState('2000');
  const [diet, setDiet] = useState('');
  const [shouldGenerate, setShouldGenerate] = useState(false);

  const { data: mealPlan, isLoading, isError } = useGenerateMealPlan(
    targetCalories,
    diet,
    shouldGenerate
  );

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setShouldGenerate(true);
  };

  // The Spoonacular meal planner API returns an imageType (e.g. "jpg"), but not the full image URL.
  // The base URL for recipe images is https://spoonacular.com/recipeImages/{id}-556x370.{imageType}
  const getImageUrl = (id: number, imageType: string) => {
    return `https://spoonacular.com/recipeImages/${id}-556x370.${imageType || 'jpg'}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <div className="max-w-6xl mx-auto mt-8">
        
        <header className="mb-12">
          <div className="flex justify-between items-end border-b border-border pb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">Daily Meal Planner</h1>
              <p className="text-foreground/70 text-lg">Generate a personalized full-day meal plan instantly.</p>
            </div>
            <Link href="/">
              <button className="px-4 py-2 border border-border rounded-full hover:bg-muted transition-colors text-sm font-medium">
                Back Home
              </button>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Controls Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border shadow-sm rounded-3xl p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Plan Settings</h2>
              
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-foreground/80">Target Calories</label>
                    <span className="font-black text-dish-green">{targetCalories} kcal</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="5000"
                    step="50"
                    value={targetCalories}
                    onChange={(e) => {
                      setTargetCalories(e.target.value);
                      setShouldGenerate(false);
                    }}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-dish-green"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 text-foreground/80">Diet (Optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {[{value: '', label: 'Anything'}, {value: 'vegetarian', label: 'Vegetarian'}, {value: 'vegan', label: 'Vegan'}, {value: 'paleo', label: 'Paleo'}, {value: 'ketogenic', label: 'Keto'}, {value: 'gluten free', label: 'Gluten Free'}].map((d) => (
                      <button
                        key={d.label}
                        type="button"
                        onClick={() => {
                          setDiet(d.value);
                          setShouldGenerate(false);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                          diet === d.value 
                          ? 'bg-dish-green text-white shadow-md' 
                          : 'bg-muted text-foreground/70 hover:bg-border'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-dish-green text-white font-bold rounded-xl hover:bg-dish-green-light transition-colors shadow-md disabled:opacity-50"
                >
                  {isLoading ? 'Generating...' : 'Generate Plan'}
                </button>
              </form>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            {!shouldGenerate && !isLoading && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-border rounded-3xl opacity-50">
                <div className="text-5xl mb-4">📅</div>
                <h3 className="text-2xl font-bold mb-2">No Plan Generated</h3>
                <p>Adjust your settings on the left and click Generate to see your personalized meals.</p>
              </div>
            )}

            {isError && (
              <div className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200">
                <h3 className="font-bold mb-1">Error</h3>
                <p>Failed to generate meal plan. Please try different settings or check your API key.</p>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-center items-center py-32">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dish-green"></div>
              </div>
            )}

            {mealPlan && !isLoading && !isError && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                
                {/* Macros Summary */}
                <div className="bg-muted border border-border rounded-3xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-sm">
                  <div>
                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1">Calories</div>
                    <div className="text-3xl font-black text-dish-green">{mealPlan.nutrients.calories}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1">Protein</div>
                    <div className="text-3xl font-black">{mealPlan.nutrients.protein}g</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1">Carbs</div>
                    <div className="text-3xl font-black">{mealPlan.nutrients.carbohydrates}g</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1">Fat</div>
                    <div className="text-3xl font-black">{mealPlan.nutrients.fat}g</div>
                  </div>
                </div>

                {/* Meals */}
                <div className="space-y-6">
                  {mealPlan.meals.map((meal, index) => {
                    const mealLabels = ['Breakfast', 'Lunch', 'Dinner'];
                    return (
                      <Link href={`/recipes/${meal.id}`} key={meal.id} className="block">
                        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col md:flex-row">
                          <div className="md:w-1/3 h-48 md:h-auto bg-muted overflow-hidden">
                            <img 
                              src={getImageUrl(meal.id, meal.imageType)} 
                              alt={meal.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-8 flex flex-col justify-center flex-1">
                            <div className="text-xs font-bold text-dish-green uppercase tracking-widest mb-2">
                              {mealLabels[index] || `Meal ${index + 1}`}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-dish-green transition-colors line-clamp-2">
                              {meal.title}
                            </h3>
                            <div className="flex gap-4 text-sm text-foreground/70">
                              <span className="flex items-center gap-1">
                                ⏱️ {meal.readyInMinutes} mins
                              </span>
                              <span className="flex items-center gap-1">
                                🍽️ {meal.servings} servings
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
