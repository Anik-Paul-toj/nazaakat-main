import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    const { secret, paths, tags } = await request.json();
    
    // Verify secret to prevent unauthorized revalidation
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid secret' 
      }, { status: 401 });
    }

    // Revalidate specific paths
    if (paths && Array.isArray(paths)) {
      for (const path of paths) {
        revalidatePath(path);
      }
    }

    // Revalidate specific tags
    if (tags && Array.isArray(tags)) {
      for (const tag of tags) {
        revalidateTag(tag);
      }
    }

    // Default revalidations for product updates
    revalidatePath('/');
    revalidatePath('/shop');
    revalidateTag('products');

    return NextResponse.json({
      success: true,
      message: 'Revalidation completed',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Revalidation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Revalidation failed',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}

// Health check for revalidation endpoint
export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Revalidation endpoint is healthy',
    timestamp: new Date().toISOString()
  });
}
