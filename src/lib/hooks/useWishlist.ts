"use client";

import { useState, useEffect, useCallback } from 'react';
import { useAuthContext } from '@/lib/context/AuthContext';

interface WishlistItem {
  _id: string;
  name: string;
  color: string;
  tag: string;
  mrp: number;
  discountedPrice: number;
  photos: Array<{
    public_id: string;
    url: string;
    secure_url: string;
    width?: number;
    height?: number;
    format?: string;
    resource_type?: string;
  }>;
  discountPercentage: number;
}

export const useWishlist = () => {
  const { isAuthenticated, addToWishlist, removeFromWishlist, getWishlist, user } = useAuthContext();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if a product is in wishlist
  const isInWishlist = (productId: string): boolean => {
    return user?.wishlist?.includes(productId) || false;
  };

  // Fetch full wishlist with product details
  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlistItems([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await getWishlist();
      if (result.success) {
        setWishlistItems(result.wishlist || []);
      } else {
        setError(result.error || 'Failed to fetch wishlist');
      }
    } catch (err) {
      console.error("Fetch wishlist error:", err);
      setError('Failed to fetch wishlist');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, getWishlist]);  // Add product to wishlist
  const addProduct = async (productId: string) => {
    if (!isAuthenticated) {
      return { success: false, error: 'Please login to add items to wishlist' };
    }

    try {
      const result = await addToWishlist(productId);
      if (result.success) {
        // Refresh wishlist
        fetchWishlist();
      }
      return result;
    } catch (err) {
      console.error("Add to wishlist error:", err);
      return { success: false, error: 'Failed to add to wishlist' };
    }
  };

  // Remove product from wishlist
  const removeProduct = async (productId: string) => {
    if (!isAuthenticated) {
      return { success: false, error: 'Please login first' };
    }

    try {
      const result = await removeFromWishlist(productId);
      if (result.success) {
        // Refresh wishlist
        fetchWishlist();
      }
      return result;
    } catch (err) {
      console.error("Remove from wishlist error:", err);
      return { success: false, error: 'Failed to remove from wishlist' };
    }
  };

  // Toggle wishlist status
  const toggleWishlist = async (productId: string) => {
    if (isInWishlist(productId)) {
      return removeProduct(productId);
    } else {
      return addProduct(productId);
    }
  };

  // Load wishlist on mount and when authentication changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlistItems([]);
    }
  }, [isAuthenticated, fetchWishlist]);

  return {
    wishlistItems,
    isLoading,
    error,
    isInWishlist,
    addProduct,
    removeProduct,
    toggleWishlist,
    fetchWishlist,
  };
};
