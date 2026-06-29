import { useQuery } from '@tanstack/react-query';

export interface GroceryProduct {
  id: number;
  title: string;
  image: string;
  imageType: string;
}

export interface GrocerySearchResponse {
  products: GroceryProduct[];
  totalProducts: number;
  type: string;
  offset: number;
  number: number;
}

export function useGrocerySearch(query: string) {
  return useQuery({
    queryKey: ['grocery', 'search', query],
    queryFn: async (): Promise<GrocerySearchResponse> => {
      const res = await fetch(`/api/grocery/search?query=${encodeURIComponent(query)}`);
      if (!res.ok) {
        throw new Error('Failed to search grocery products');
      }
      return res.json();
    },
    enabled: Boolean(query),
  });
}

export interface MenuItem {
  id: number;
  title: string;
  restaurantChain: string;
  image: string;
  imageType: string;
  readableServingSize?: string;
  servings?: {
    number: number;
    size: number;
    unit: string;
  };
}

export interface RestaurantSearchResponse {
  menuItems: MenuItem[];
  totalMenuItems: number;
  type: string;
  offset: number;
  number: number;
}

export function useRestaurantSearch(query: string) {
  return useQuery({
    queryKey: ['restaurants', 'search', query],
    queryFn: async (): Promise<RestaurantSearchResponse> => {
      const res = await fetch(`/api/restaurants/search?query=${encodeURIComponent(query)}`);
      if (!res.ok) {
        throw new Error('Failed to search restaurant items');
      }
      return res.json();
    },
    enabled: Boolean(query),
  });
}
