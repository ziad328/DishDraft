import { NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export async function GET(request: Request) {
  if (!SPOONACULAR_API_KEY) {
    return NextResponse.json({ error: 'Spoonacular API key is not configured' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  
  // timeFrame (day or week), targetCalories, diet, exclude
  const queryParams = new URLSearchParams(searchParams);
  queryParams.append('apiKey', SPOONACULAR_API_KEY);

  try {
    const response = await fetch(`${BASE_URL}/mealplanner/generate?${queryParams.toString()}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/mealplanner/generate:', error);
    return NextResponse.json({ error: 'Failed to generate meal plan' }, { status: 500 });
  }
}
