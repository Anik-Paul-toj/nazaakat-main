import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const search = searchParams.get('search');
    const tag = searchParams.get('tag');
    const color = searchParams.get('color');
    const bestSelling = searchParams.get('bestSelling');
    const sort = searchParams.get('sort');
    const limit = searchParams.get('limit');
    const exclude = searchParams.get('exclude');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    // Build MongoDB query
    const query: Record<string, unknown> = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { color: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (tag) {
      query.tag = tag;
    }
    
    if (color) {
      query.color = { $regex: color, $options: 'i' };
    }
    
    if (bestSelling === 'true') {
      query.bestSelling = true;
    }

    // Exclude specific product (for related products)
    if (exclude) {
      try {
        query._id = { $ne: new ObjectId(exclude) };
      } catch (error) {
        console.error('Invalid exclude ID:', exclude, error);
      }
    }

    // Price range filtering
    if (minPrice || maxPrice) {
      const priceQuery: { $gte?: number; $lte?: number } = {};
      if (minPrice) priceQuery.$gte = parseInt(minPrice);
      if (maxPrice) priceQuery.$lte = parseInt(maxPrice);
      query.mrp = priceQuery;
    }

    // Build sort options
    let sortOptions: Record<string, 1 | -1> = { createdAt: -1 }; // Default sort by newest
    if (sort) {
      switch (sort) {
        case 'price-asc':
          sortOptions = { discountedPrice: 1 };
          break;
        case 'price-desc':
          sortOptions = { discountedPrice: -1 };
          break;
        case 'name-asc':
          sortOptions = { name: 1 };
          break;
        case 'name-desc':
          sortOptions = { name: -1 };
          break;
        case 'newest':
          sortOptions = { createdAt: -1 };
          break;
        case 'oldest':
          sortOptions = { createdAt: 1 };
          break;
      }
    }

    // Execute query
    const collection = db.collection('products');
    let cursor = collection.find(query).sort(sortOptions);
    
    if (limit) {
      cursor = cursor.limit(parseInt(limit));
    }
    
    const products = await cursor.toArray();
    const count = await collection.countDocuments(query);

    // Transform products for response
    const transformedProducts = products.map(product => {
      // Handle flexible field names for pricing
      const actualPrice = product.discountedPrice ?? product.price ?? product.mrp;
      const discountAmount = product.mrp - actualPrice;
      const discountPercentage = discountAmount > 0 ? Math.round((discountAmount / product.mrp) * 100) : 0;
      
      return {
        ...product,
        _id: product._id.toString(),
        discountedPrice: actualPrice,
        discountPercentage: discountPercentage
      };
    });

    return NextResponse.json({
      success: true,
      data: transformedProducts,
      count: count
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Surrogate-Control': 'no-store',
      }
    });

  } catch (error) {
    console.error('Products API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to fetch products',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const body = await request.json();
    
    // Add timestamps
    const productData = {
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      discountPercentage: Math.round(((body.mrp - body.discountedPrice) / body.mrp) * 100)
    };

    const collection = db.collection('products');
    const result = await collection.insertOne(productData);

    return NextResponse.json({
      success: true,
      data: {
        ...productData,
        _id: result.insertedId.toString()
      }
    });

  } catch (error) {
    console.error('Create Product API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to create product',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}