"use client";

import { useEffect, useState } from 'react';
import { getProducts, transformAdminProduct } from '../api';
import { Product } from '@/types/product.types';

export const useProducts = (category?: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const adminProducts = await getProducts();
        const transformedProducts = adminProducts.map(transformAdminProduct);
        
        // Filter by category if specified
        if (category) {
          const categoryMap: { [key: string]: string } = {
            'pendant': 'Pendant',
            'bracelets': 'Bracelets', 
            'jhumkas': 'Jhumkas',
            'others': 'Others'
          };
          
          const tagFilter = categoryMap[category.toLowerCase()];
          if (tagFilter) {
            const filteredProducts = transformedProducts.filter(product => product.tag === tagFilter);
            setProducts(filteredProducts);
          } else {
            setProducts(transformedProducts);
          }
        } else {
          setProducts(transformedProducts);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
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
  }, [category]);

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
      getProducts().then(adminProducts => {
        const transformedProducts = adminProducts.map(transformAdminProduct);
        setProducts(transformedProducts);
        setLoading(false);
      }).catch(err => {
        setError('Failed to refresh products');
        setLoading(false);
      });
    }
  };
}; 