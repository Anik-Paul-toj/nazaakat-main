import { useState } from 'react';

interface Coupon {
  code: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minOrderAmount: number;
}

interface UseCouponsReturn {
  loading: boolean;
  error: string | null;
  validateCoupon: (couponCode: string, userId?: string) => Promise<{ success: boolean; coupon?: Coupon; error?: string }>;
  claimCoupon: (couponCode: string, userId: string) => Promise<{ success: boolean; error?: string }>;
}

export const useCoupons = (): UseCouponsReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateCoupon = async (couponCode: string, userId?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          couponCode, 
          userId, 
          action: 'validate' 
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        return { success: true, coupon: data.coupon };
      } else {
        setError(data.error);
        return { success: false, error: data.error };
      }
    } catch (err) {
      const errorMessage = 'Network error. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const claimCoupon = async (couponCode: string, userId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          couponCode, 
          userId, 
          action: 'claim' 
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        return { success: true };
      } else {
        setError(data.error);
        return { success: false, error: data.error };
      }
    } catch (err) {
      const errorMessage = 'Network error. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    validateCoupon,
    claimCoupon,
  };
};
