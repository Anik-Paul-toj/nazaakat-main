import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('products');

    // Get various statistics
    const [
      totalProducts,
      bestSellingCount,
      categoryStats,
      priceStats
    ] = await Promise.all([
      collection.countDocuments(),
      collection.countDocuments({ bestSelling: true }),
      collection.aggregate([
        {
          $group: {
            _id: '$tag',
            count: { $sum: 1 },
            avgPrice: { $avg: '$discountedPrice' }
          }
        }
      ]).toArray(),
      collection.aggregate([
        {
          $group: {
            _id: null,
            minPrice: { $min: '$discountedPrice' },
            maxPrice: { $max: '$discountedPrice' },
            avgPrice: { $avg: '$discountedPrice' }
          }
        }
      ]).toArray()
    ]);

    const stats = {
      totalProducts,
      bestSellingCount,
      regularProducts: totalProducts - bestSellingCount,
      categoryBreakdown: categoryStats,
      priceRange: priceStats[0] || { minPrice: 0, maxPrice: 0, avgPrice: 0 }
    };

    return NextResponse.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Product Stats API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to fetch product statistics',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}
