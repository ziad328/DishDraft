import { useQuery } from '@tanstack/react-query';

// Type definitions for Spoonacular responses
export interface Recipe {
  id: number;
  title: string;
  image: string;
  imageType: string;
  nutrition?: {
    nutrients: {
      name: string;
      amount: number;
      unit: string;
    }[];
  };
}

export interface RecipeSearchResponse {
  results: Recipe[];
  offset: number;
  number: number;
  totalResults: number;
}

export interface RecipeDetails {
  id: number;
  title: string;
  image: string;
  servings: number;
  readyInMinutes: number;
  sourceUrl: string;
  summary: string;
  extendedIngredients: {
    id: number;
    original: string;
    amount: number;
    unit: string;
    name: string;
  }[];
  analyzedInstructions: {
    name: string;
    steps: {
      number: number;
      step: string;
      ingredients: { id: number; name: string; image: string }[];
      equipment: { id: number; name: string; image: string }[];
    }[];
  }[];
}

// Hook to search recipes
export function useRecipeSearch(query: string, options: Record<string, string> = {}) {
  return useQuery({
    queryKey: ['recipes', 'search', query, options],
    queryFn: async (): Promise<RecipeSearchResponse> => {
      const params = new URLSearchParams();
      if (query) params.append('query', query);
      
      // Append any additional options (like diet, maxCalories, etc.)
      Object.entries(options).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      const res = await fetch(`/api/recipes/search?${params.toString()}`);
      if (!res.ok) {
        throw new Error('Failed to fetch recipes');
      }
      return res.json();
    },
    // Don't run the query if there is no query string and no options
    enabled: Boolean(query || Object.keys(options).length > 0),
  });
}

// Hook to get specific recipe details
export function useRecipeDetails(id: string | number | null) {
  return useQuery({
    queryKey: ['recipes', 'details', id],
    queryFn: async (): Promise<RecipeDetails> => {
      const res = await fetch(`/api/recipes/${id}`);
      if (!res.ok) {
        throw new Error('Failed to fetch recipe details');
      }
      return res.json();
    },
    enabled: Boolean(id),
  });
}

// Hook to get recipe nutrition widget (HTML)
export function useRecipeNutritionWidget(id: string | number | null) {
  return useQuery({
    queryKey: ['recipes', 'nutritionWidget', id],
    queryFn: async (): Promise<string> => {
      const res = await fetch(`/api/recipes/${id}/nutritionWidget`);
      if (!res.ok) {
        throw new Error('Failed to fetch nutrition widget');
      }
      return res.text();
    },
    enabled: Boolean(id),
  });
}

export interface GuessNutritionResponse {
  recipesUsed: number;
  calories: { value: number; unit: string };
  fat: { value: number; unit: string };
  protein: { value: number; unit: string };
  carbs: { value: number; unit: string };
}

// Hook to guess nutrition by dish name
export function useGuessNutrition(title: string) {
  return useQuery({
    queryKey: ['recipes', 'guessNutrition', title],
    queryFn: async (): Promise<GuessNutritionResponse> => {
      const res = await fetch(`/api/recipes/guessNutrition?title=${encodeURIComponent(title)}`);
      if (!res.ok) {
        throw new Error('Failed to guess nutrition');
      }
      return res.json();
    },
    enabled: Boolean(title),
  });
}
