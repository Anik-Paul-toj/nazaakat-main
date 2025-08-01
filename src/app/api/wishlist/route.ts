import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { extractTokenFromRequest, verifyJWT } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// GET - Get user's wishlist
export async function GET(request: NextRequest) {
  try {
    // Extract and verify JWT token
    const token = extractTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authorization token required' },
        { status: 401 }
      );
    }

    const decodedToken = verifyJWT(token);
    if (!decodedToken) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const { db } = await connectToDatabase();
    
    // Get user's wishlist with product details
    const usersCollection = db.collection('users');
    const productsCollection = db.collection('products');
    
    const user = await usersCollection.findOne({ _id: new ObjectId(decodedToken.userId) });
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Get full product details for wishlist items
    const wishlistProducts = await productsCollection
      .find({ _id: { $in: user.wishlist || [] } })
      .toArray();

    return NextResponse.json({
      success: true,
      wishlist: wishlistProducts,
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Add product to wishlist
export async function POST(request: NextRequest) {
  try {
    // Extract and verify JWT token
    const token = extractTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authorization token required' },
        { status: 401 }
      );
    }

    const decodedToken = verifyJWT(token);
    if (!decodedToken) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const { productId } = await request.json();
    if (!productId) {
      return NextResponse.json(
        { success: false, error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');
    const productsCollection = db.collection('products');

    // Verify product exists
    const product = await productsCollection.findOne({ _id: new ObjectId(productId) });
    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    // Add to user's wishlist (if not already present)
    const result = await usersCollection.updateOne(
      { _id: new ObjectId(decodedToken.userId) },
      {
        $addToSet: { wishlist: new ObjectId(productId) },
        $set: { updatedAt: new Date() },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product added to wishlist',
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Remove product from wishlist
export async function DELETE(request: NextRequest) {
  try {
    // Extract and verify JWT token
    const token = extractTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authorization token required' },
        { status: 401 }
      );
    }

    const decodedToken = verifyJWT(token);
    if (!decodedToken) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const { productId } = await request.json();
    if (!productId) {
      return NextResponse.json(
        { success: false, error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const usersCollection = db.collection('users');

    // Remove from user's wishlist
    const result = await usersCollection.updateOne(
      { _id: new ObjectId(decodedToken.userId) },
      {
        $pull: { wishlist: new ObjectId(productId) },
        $set: { updatedAt: new Date() },
      } as Record<string, unknown>
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product removed from wishlist',
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
