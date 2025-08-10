import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'Invalid product ID' },
        { status: 400 }
      );
    }

    const collection = db.collection('products');
    const product = await collection.findOne({ _id: new ObjectId(id) });

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    // Transform product for response
    const actualPrice = product.discountedPrice ?? product.price ?? product.mrp;
    const discountAmount = product.mrp - actualPrice;
    const discountPercentage = discountAmount > 0 ? Math.round((discountAmount / product.mrp) * 100) : 0;
    
    const transformedProduct = {
      ...product,
      _id: product._id.toString(),
      discountedPrice: actualPrice,
      discountPercentage: discountPercentage
    };

    return NextResponse.json({
      success: true,
      data: transformedProduct
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Surrogate-Control': 'no-store',
      }
    });

  } catch (error) {
    console.error('Product API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to fetch product',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const { id } = params;
    const body = await request.json();

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'Invalid product ID' },
        { status: 400 }
      );
    }

    // Add updated timestamp and recalculate discount percentage
    const collection = db.collection('products');
    
    const updateData = {
      ...body,
      updatedAt: new Date().toISOString(),
    };

    // Calculate discount percentage if pricing fields are updated
    if (body.mrp || body.discountedPrice || body.price) {
      const mrp = body.mrp || (await collection.findOne({ _id: new ObjectId(id) }))?.mrp || 0;
      const actualPrice = body.discountedPrice ?? body.price ?? mrp;
      const discountAmount = mrp - actualPrice;
      updateData.discountPercentage = discountAmount > 0 ? Math.round((discountAmount / mrp) * 100) : 0;
      
      // Ensure we store the correct price field
      if (body.price && !body.discountedPrice) {
        updateData.discountedPrice = body.price;
      }
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => 
      updateData[key] === undefined && delete updateData[key]
    );

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    // Get updated product
    const updatedProduct = await collection.findOne({ _id: new ObjectId(id) });

    if (!updatedProduct) {
      return NextResponse.json(
        { success: false, message: 'Product not found after update' },
        { status: 404 }
      );
    }

    // Trigger frontend cache invalidation (optional)
    try {
      if (process.env.REVALIDATION_SECRET) {
        await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'}/revalidate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            secret: process.env.REVALIDATION_SECRET,
            paths: ['/', '/shop'],
            tags: ['products']
          })
        });
      }
    } catch (revalidateError) {
      console.warn('Revalidation failed:', revalidateError);
      // Don't fail the update if revalidation fails
    }

    return NextResponse.json({
      success: true,
      data: {
        ...updatedProduct,
        _id: updatedProduct._id.toString(),
        discountedPrice: updatedProduct.discountedPrice ?? updatedProduct.price ?? updatedProduct.mrp,
        discountPercentage: updatedProduct.discountPercentage ?? 0
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
        'Surrogate-Control': 'no-store',
      }
    });

  } catch (error) {
    console.error('Update Product API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to update product',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: 'Invalid product ID' },
        { status: 400 }
      );
    }

    const collection = db.collection('products');
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error) {
    console.error('Delete Product API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to delete product',
        error: process.env.NODE_ENV === 'development' ? (error as Error).message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}
