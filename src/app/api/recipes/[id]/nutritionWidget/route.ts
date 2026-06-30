import { NextResponse } from 'next/server';

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!SPOONACULAR_API_KEY) {
    return new NextResponse('Spoonacular API key is not configured', { status: 500 });
  }

  const { id } = await params;

  try {
    // Note: This endpoint natively returns HTML, so we set Accept to text/html
    const response = await fetch(`${BASE_URL}/recipes/${id}/nutritionWidget?defaultCss=true&apiKey=${SPOONACULAR_API_KEY}`, {
      headers: {
        'Accept': 'text/html'
      }
    });
    
    if (!response.ok) {
      return new NextResponse('Failed to fetch nutrition widget', { status: response.status });
    }

    const htmlContent = await response.text();
    
    // Return HTML response
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  } catch (error) {
    console.error(`Error in /api/recipes/${id}/nutritionWidget:`, error);
    return new NextResponse('Failed to fetch nutrition widget', { status: 500 });
  }
}
