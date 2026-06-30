import { NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!SPOONACULAR_API_KEY) {
    return NextResponse.json({ error: 'Spoonacular API key is not configured' }, { status: 500 });
  }

  const { id } = await params;

  try {
    const response = await fetch(`${BASE_URL}/recipes/${id}/information?apiKey=${SPOONACULAR_API_KEY}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Error in /api/recipes/${id}:`, error);
    return NextResponse.json({ error: 'Failed to fetch recipe details' }, { status: 500 });
  }
}
