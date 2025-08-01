export interface Coupon {
  code: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minOrderAmount: number;
  isActive: boolean;
  createdAt: Date;
  description?: string;
}

export interface UserCoupon {
  userId: string;
  couponCode: string;
  claimedAt: Date;
  isUsed: boolean;
  usedAt: Date | null;
}

export interface CouponValidationResponse {
  success: boolean;
  coupon?: Coupon;
  error?: string;
}

export interface CouponClaimResponse {
  success: boolean;
  message?: string;
  error?: string;
}
