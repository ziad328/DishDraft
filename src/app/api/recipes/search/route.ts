import { NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export async function GET(request: Request) {
  if (!SPOONACULAR_API_KEY) {
    return NextResponse.json({ error: 'Spoonacular API key is not configured' }, { status: 500 });
  }

  // Get search params from the incoming request
  const { searchParams } = new URL(request.url);
  
  // Forward all query parameters to the Spoonacular API
  const queryParams = new URLSearchParams(searchParams);
  queryParams.append('apiKey', SPOONACULAR_API_KEY);

  try {
    const response = await fetch(`${BASE_URL}/recipes/complexSearch?${queryParams.toString()}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/recipes/search:', error);
    return NextResponse.json({ error: 'Failed to fetch recipes' }, { status: 500 });
  }
}
