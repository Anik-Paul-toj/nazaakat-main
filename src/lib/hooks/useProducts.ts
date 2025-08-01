"use client";

import { useEffect, useState } from 'react';
import { apiService, transformAdminProduct } from '../api';
import { Product } from '@/types/product.types';

export const useProducts = (category?: string, searchQuery?: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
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
        
        const adminProducts = await apiService.getProducts(params);
        const transformedProducts = adminProducts.map(transformAdminProduct);
        setProducts(transformedProducts);
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setError('Failed to load products from admin portal');
        // Don't set loading to false immediately, let it timeout
      } finally {
        // Set loading to false after a short delay to show fallback data
        setTimeout(() => {
          setLoading(false);
        }, 2000); // 2 second timeout
      }
    };

    fetchProducts();
  }, [category, searchQuery]);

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

  return {
    products,
    loading,
    error,
    newArrivals: getNewArrivals(),
    topSelling: getTopSelling(),
    getProductsByTag,
    refreshProducts: () => {
      setLoading(true);
      apiService.getProducts().then(adminProducts => {
        const transformedProducts = adminProducts.map(transformAdminProduct);
        setProducts(transformedProducts);
        setLoading(false);
      }).catch(() => {
        setError('Failed to refresh products');
        setLoading(false);
      });
    }
  };
}; 