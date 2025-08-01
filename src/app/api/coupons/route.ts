import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, couponCode, action } = body;

    if (!couponCode) {
      return NextResponse.json(
        { success: false, error: 'Coupon code is required' },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const couponsCollection = db.collection('coupons');
    const userCouponsCollection = db.collection('userCoupons');

    if (action === 'validate') {
      // Validate coupon code
      const coupon = await couponsCollection.findOne({ code: couponCode, isActive: true });
      
      if (!coupon) {
        return NextResponse.json(
          { success: false, error: 'Invalid or expired coupon code' },
          { status: 400 }
        );
      }

      // Check if user has already used this coupon
      if (userId) {
        const userCoupon = await userCouponsCollection.findOne({ 
          userId, 
          couponCode, 
          isUsed: true 
        });
        
        if (userCoupon) {
          return NextResponse.json(
            { success: false, error: 'Coupon already used' },
            { status: 400 }
          );
        }
      }

      return NextResponse.json({
        success: true,
        coupon: {
          code: coupon.code,
          discount: coupon.discount,
          discountType: coupon.discountType,
          minOrderAmount: coupon.minOrderAmount,
        }
      });
    }

    if (action === 'claim') {
      // Store claimed coupon for user
      if (!userId) {
        return NextResponse.json(
          { success: false, error: 'User ID is required' },
          { status: 400 }
        );
      }

      // Check if user already has this coupon
      const existingCoupon = await userCouponsCollection.findOne({ 
        userId, 
        couponCode 
      });

      if (existingCoupon) {
        return NextResponse.json(
          { success: true, message: 'Coupon already claimed' }
        );
      }

      // Create new user coupon record
      await userCouponsCollection.insertOne({
        userId,
        couponCode,
        claimedAt: new Date(),
        isUsed: false,
        usedAt: null,
      });

      return NextResponse.json({
        success: true,
        message: 'Coupon claimed successfully'
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Coupon API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Initialize coupon data if needed
export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const couponsCollection = db.collection('coupons');
    
    // Check if WEBLAUNCH5 coupon exists
    const existingCoupon = await couponsCollection.findOne({ code: 'WEBLAUNCH5' });
    
    if (!existingCoupon) {
      // Create the WEBLAUNCH5 coupon
      await couponsCollection.insertOne({
        code: 'WEBLAUNCH5',
        discount: 5,
        discountType: 'percentage',
        minOrderAmount: 0,
        isActive: true,
        createdAt: new Date(),
        description: 'Web Launch Special - 5% off on your purchase',
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Coupon data initialized'
    });

  } catch (error) {
    console.error('Coupon initialization error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
