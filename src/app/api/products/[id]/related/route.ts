import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const productId = params.id;
    
    // Extract query parameters
    const tag = searchParams.get('tag');
    const color = searchParams.get('color');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const limit = parseInt(searchParams.get('limit') || '4');

    // First, get the current product to understand its attributes
    const currentProduct = await db.collection('products').findOne({
      _id: new ObjectId(productId)
    });

    if (!currentProduct) {
      return NextResponse.json({
        success: false,
        message: 'Product not found'
      }, { status: 404 });
    }

    // Build query for related products
    const query: Record<string, unknown> = {
      _id: { $ne: new ObjectId(productId) } // Exclude current product
    };

    // Priority-based scoring system
    const pipeline = [
      {
        $match: query
      },
      {
        $addFields: {
          score: {
            $sum: [
              // Same tag gets highest priority (30 points)
              { $cond: [{ $eq: ['$tag', currentProduct.tag] }, 30, 0] },
              // Best selling products (20 points)
              { $cond: ['$bestSelling', 20, 0] },
              // Same color (15 points)
              { $cond: [{ $eq: ['$color', currentProduct.color] }, 15, 0] },
              // Similar price range (10 points if within 30% of current price)
              {
                $cond: [
                  {
                    $and: [
                      { $gte: ['$mrp', currentProduct.mrp * 0.7] },
                      { $lte: ['$mrp', currentProduct.mrp * 1.3] }
                    ]
                  },
                  10,
                  0
                ]
              },
              // Random factor for variety (0-5 points)
              { $multiply: [{ $rand: {} }, 5] }
            ]
          }
        }
      },
      {
        $sort: { score: -1, createdAt: -1 }
      },
      {
        $limit: limit
      }
    ];

    const relatedProducts = await db.collection('products')
      .aggregate(pipeline)
      .toArray();

    return NextResponse.json({
      success: true,
      data: relatedProducts,
      count: relatedProducts.length,
      basedOn: {
        tag: currentProduct.tag,
        color: currentProduct.color,
        price: currentProduct.mrp
      }
    });

  } catch (error) {
    console.error('Error fetching related products:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch related products'
    }, { status: 500 });
  }
}
