import { NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export async function GET(request: Request) {
  if (!SPOONACULAR_API_KEY) {
    return NextResponse.json({ error: 'Spoonacular API key is not configured' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const ingredientName = searchParams.get('ingredientName');

  if (!ingredientName) {
    return NextResponse.json({ error: 'ingredientName query parameter is required' }, { status: 400 });
  }

  try {
    const response = await fetch(`${BASE_URL}/food/ingredients/substitutes?ingredientName=${encodeURIComponent(ingredientName)}&apiKey=${SPOONACULAR_API_KEY}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/ingredients/substitutes:', error);
    return NextResponse.json({ error: 'Failed to fetch ingredient substitutes' }, { status: 500 });
  }
}
