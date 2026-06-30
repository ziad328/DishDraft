import { useQuery } from '@tanstack/react-query';

export interface MealPlanRecipe {
  id: number;
  imageType: string;
  title: string;
  readyInMinutes: number;
  servings: number;
  sourceUrl: string;
}

export interface MealPlanDay {
  meals: MealPlanRecipe[];
  nutrients: {
    calories: number;
    protein: number;
    fat: number;
    carbohydrates: number;
  };
}

// Hook to generate a daily meal plan
export function useGenerateMealPlan(
  targetCalories: string, 
  diet: string, 
  enabled: boolean
) {
  return useQuery({
    queryKey: ['mealplanner', 'generate', targetCalories, diet],
    queryFn: async (): Promise<MealPlanDay> => {
      const params = new URLSearchParams();
      params.append('timeFrame', 'day');
      if (targetCalories) params.append('targetCalories', targetCalories);
      if (diet) params.append('diet', diet);

      const res = await fetch(`/api/mealplanner/generate?${params.toString()}`);
      if (!res.ok) {
        throw new Error('Failed to generate meal plan');
      }
      return res.json();
    },
    enabled: enabled,
  });
}
