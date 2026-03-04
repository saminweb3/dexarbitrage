import { NextResponse } from 'next/server';

// This forces the route to be dynamic and not static at build time
export const dynamic = 'force-dynamic';
export const revalidate = 60; 

export async function GET() {
  try {
    const res = await fetch(
      https://api.geckoterminal.com/api/v2/networks/eth/trending_pools,
      { 
        headers: { 
          'Accept': 'application/json;version=20230203',
          'User-Agent': 'Mozilla/5.0' // Some APIs require a User-Agent
        },
        next: { revalidate: 60 } 
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: API responded with status: ${res.status} }, 
        { status: res.status }
      );
    }

    const data = await res.json();
    
    // Always return using NextResponse.json to ensure correct headers
    return NextResponse.json(data);

  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message }, 
      { status: 500 }
    );
  }
}