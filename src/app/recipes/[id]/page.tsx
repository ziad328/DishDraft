'use client';

import { useRecipeDetails, useRecipeNutritionWidget } from '@/hooks/useRecipes';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function RecipeDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: recipe, isLoading: isLoadingRecipe, isError: isErrorRecipe } = useRecipeDetails(id);
  const { data: nutritionWidget, isLoading: isLoadingWidget } = useRecipeNutritionWidget(id);

  if (isLoadingRecipe) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dish-green"></div>
      </div>
    );
  }

  if (isErrorRecipe || !recipe) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-background p-8">
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-200">
          <h2 className="text-xl font-bold mb-2">Error Loading Recipe</h2>
          <p>We couldn't load the details for this recipe.</p>
          <Link href="/recipes" className="text-red-900 underline mt-4 inline-block">Back to Search</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header / Hero */}
      <div className="relative w-full h-[40vh] min-h-75 bg-muted">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
          <div className="max-w-5xl mx-auto w-full">
            <Link href="/recipes">
              <button className="mb-4 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full transition-colors text-sm font-medium">
                &larr; Back to Recipes
              </button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">{recipe.title}</h1>
            <div className="flex gap-4 text-white/90">
              <span className="font-medium bg-black/30 px-3 py-1 rounded-full">{recipe.readyInMinutes} mins</span>
              <span className="font-medium bg-black/30 px-3 py-1 rounded-full">{recipe.servings} servings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content: Instructions & Summary */}
        <div className="lg:col-span-2 space-y-12">
          
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2">About this recipe</h2>
            <div 
              className="prose prose-green max-w-none text-foreground/80" 
              dangerouslySetInnerHTML={{ __html: recipe.summary }} 
            />
          </section>

          {recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b border-border pb-2">Instructions</h2>
              <div className="space-y-8">
                {recipe.analyzedInstructions[0].steps.map((step) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 bg-dish-green text-white font-bold rounded-full flex items-center justify-center">
                      {step.number}
                    </div>
                    <div>
                      <p className="text-foreground/90 mt-2">{step.step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar: Ingredients & Nutrition */}
        <div className="space-y-8">
          
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Ingredients</h3>
            <ul className="space-y-3">
              {recipe.extendedIngredients.map((ing, idx) => (
                <li key={`${ing.id}-${idx}`} className="flex justify-between items-center text-sm border-b border-border/50 pb-2 last:border-0">
                  <span className="font-medium text-foreground/80">{ing.name}</span>
                  <span className="text-foreground/60">{ing.amount} {ing.unit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Nutrition Facts</h3>
            {isLoadingWidget ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dish-green"></div>
              </div>
            ) : nutritionWidget ? (
              <div 
                className="nutrition-widget-container"
                dangerouslySetInnerHTML={{ __html: nutritionWidget }}
              />
            ) : (
              <p className="text-sm text-foreground/50">Nutrition data unavailable.</p>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
