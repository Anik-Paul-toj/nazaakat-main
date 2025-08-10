"use client";

import { useEffect, useState, useCallback } from 'react';
import { apiService, transformAdminProduct } from '../api';
import { Product } from '@/types/product.types';

export const useProducts = (category?: string, searchQuery?: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (showLoading: boolean = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError(null);
      
      // Build parameters object
      const params: {
        search?: string;
        tag?: string;
      } = {};
      if (searchQuery) {
        params.search = searchQuery;
      }
      if (category) {
        const categoryMap: { [key: string]: string } = {
          'pendant': 'Pendant',
          'bracelets': 'Bracelets', 
          'jhumkas': 'Jhumkas',
          'others': 'Others'
        };
        const tagFilter = categoryMap[category.toLowerCase()];
        if (tagFilter) {
          params.tag = tagFilter;
        }
      }
      
      // Add cache-busting parameter
      const url = new URL('/api/products', window.location.origin);
      Object.entries(params).forEach(([key, value]) => {
        if (value) url.searchParams.set(key, value);
      });
      url.searchParams.set('t', Date.now().toString());
      
      const response = await fetch(url.toString(), {
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      if (result.success && result.data) {
        const transformedProducts = result.data.map(transformAdminProduct);
        setProducts(transformedProducts);
      } else {
        throw new Error(result.message || 'Failed to fetch products');
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setError('Failed to load products from admin portal');
      // Don't reset products array, keep existing data if any
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, [category, searchQuery]);

  // Initial fetch
  useEffect(() => {
    fetchProducts(true);
  }, [fetchProducts]);

  // Refresh when window regains focus (user returns to tab)
  useEffect(() => {
    const handleFocus = () => {
      // Only refresh if it's been more than 10 seconds since last fetch
      const now = Date.now();
      const lastFetchTime = localStorage.getItem('lastProductFetch');
      if (!lastFetchTime || now - parseInt(lastFetchTime) > 10000) {
        localStorage.setItem('lastProductFetch', now.toString());
        fetchProducts(false); // Silent refresh
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [fetchProducts]);

  // Get new arrivals (latest products)
  const getNewArrivals = () => {
    return products
      .sort((a, b) => new Date(b.adminId || '').getTime() - new Date(a.adminId || '').getTime())
      .slice(0, 4);
  };

  // Get top selling products
  const getTopSelling = () => {
    return products
      .filter(product => product.bestSelling)
      .slice(0, 4);
  };

  // Get products by tag
  const getProductsByTag = (tag: string) => {
    return products.filter(product => product.tag === tag);
  };

  const refreshProducts = useCallback(() => {
    fetchProducts(true);
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    newArrivals: getNewArrivals(),
    topSelling: getTopSelling(),
    getProductsByTag,
    refreshProducts,
  };
}; 