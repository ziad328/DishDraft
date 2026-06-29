import { useQuery } from '@tanstack/react-query';

export interface IngredientSubstituteResponse {
  ingredient: string;
  substitutes: string[];
  message: string;
}

// Hook to get ingredient substitutes
export function useIngredientSubstitutes(ingredientName: string) {
  return useQuery({
    queryKey: ['ingredients', 'substitutes', ingredientName],
    queryFn: async (): Promise<IngredientSubstituteResponse> => {
      const res = await fetch(`/api/ingredients/substitutes?ingredientName=${encodeURIComponent(ingredientName)}`);
      if (!res.ok) {
        throw new Error('Failed to fetch ingredient substitutes');
      }
      return res.json();
    },
    enabled: Boolean(ingredientName),
  });
}
