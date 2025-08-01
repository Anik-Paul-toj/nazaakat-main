import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { db } = await connectToDatabase();
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const search = searchParams.get('search');
    const tag = searchParams.get('tag');
    const bestSelling = searchParams.get('bestSelling');
    const sort = searchParams.get('sort');
    const limit = searchParams.get('limit');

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
    
    if (bestSelling === 'true') {
      query.bestSelling = true;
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
    const transformedProducts = products.map(product => ({
      ...product,
      _id: product._id.toString(),
      discountPercentage: Math.round(((product.mrp - product.discountedPrice) / product.mrp) * 100)
    }));

    return NextResponse.json({
      success: true,
      data: transformedProducts,
      count: count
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