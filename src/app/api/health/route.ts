import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    // Test database connection
    const { db } = await connectToDatabase();
    
    // Test collection access
    const collection = db.collection('products');
    const productCount = await collection.countDocuments();

    return NextResponse.json({
      success: true,
      message: 'API is healthy',
      data: {
        status: 'OK',
        timestamp: new Date().toISOString(),
        database: 'Connected',
        productsCount: productCount
      }
    });

  } catch (error) {
    console.error('Health Check API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'API health check failed',
        data: {
          status: 'ERROR',
          timestamp: new Date().toISOString(),
          database: 'Disconnected',
          error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
        }
      },
      { status: 500 }
    );
  }
}
