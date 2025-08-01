"use client";

import { useEffect, useState } from 'react';
import { getProducts, getRelatedProducts, transformAdminProduct } from '../api';
import { Product } from '@/types/product.types';

export const useRelatedProducts = (currentProduct?: Product, limit: number = 4) => {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      if (!currentProduct) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        // Try optimized API call first (if backend supports related products endpoint)
        let adminProducts;
        try {
          if (currentProduct.adminId) {
            // Calculate price range (±30%)
            const priceRange = {
              min: Math.floor(currentProduct.price * 0.7),
              max: Math.ceil(currentProduct.price * 1.3)
            };
            
            adminProducts = await getRelatedProducts(currentProduct.adminId, {
              tag: currentProduct.tag,
              color: currentProduct.color,
              priceRange,
              limit: limit * 2 // Get more to have better selection
            });
          }
        } catch (apiError) {
          console.log('Related products API not available, falling back to general fetch');
        }
        
        // Fallback to getting all products and filtering locally
        if (!adminProducts || adminProducts.length === 0) {
          adminProducts = await getProducts();
        }
        
        const transformedProducts = adminProducts.map(transformAdminProduct);
        
        // Filter out the current product and find related ones
        let related = transformedProducts.filter(product => 
          product.adminId !== currentProduct.adminId && 
          product.id !== currentProduct.id
        );
        
        // Priority-based recommendation system
        const recommendations: Product[] = [];
        const addedIds = new Set<number>();
        
        // Priority 1: Same tag (category) - most important for jewelry
        const sameTag = related.filter(product => 
          product.tag === currentProduct.tag
        );
        
        // Priority 2: Best selling products in same category
        const bestSellingInCategory = sameTag.filter(product => 
          product.bestSelling
        );
        
        // Priority 3: Same color within category
        const sameColorInCategory = sameTag.filter(product => 
          product.color && currentProduct.color &&
          product.color.toLowerCase() === currentProduct.color.toLowerCase()
        );
        
        // Priority 4: Similar price range (±30%) within category
        const priceRange = currentProduct.price * 0.3;
        const similarPriceInCategory = sameTag.filter(product => 
          Math.abs(product.price - currentProduct.price) <= priceRange
        );
        
        // Priority 5: Best selling products (any category)
        const bestSellingAny = related.filter(product => 
          product.bestSelling
        );
        
        // Priority 6: Same color (any category)
        const sameColorAny = related.filter(product => 
          product.color && currentProduct.color &&
          product.color.toLowerCase() === currentProduct.color.toLowerCase()
        );
        
        // Add recommendations in priority order
        const addToRecommendations = (products: Product[]) => {
          products.forEach(product => {
            if (recommendations.length < limit && !addedIds.has(product.id)) {
              recommendations.push(product);
              addedIds.add(product.id);
            }
          });
        };
        
        // Apply priority order
        addToRecommendations(bestSellingInCategory);
        addToRecommendations(sameColorInCategory);
        addToRecommendations(similarPriceInCategory);
        addToRecommendations(sameTag); // Fill remaining with same category
        addToRecommendations(bestSellingAny);
        addToRecommendations(sameColorAny);
        
        // Fill remaining slots with random products (shuffled for variety)
        const remaining = related
          .filter(product => !addedIds.has(product.id))
          .sort(() => Math.random() - 0.5); // Shuffle for variety
          
        addToRecommendations(remaining);
        
        setRelatedProducts(recommendations);
        
      } catch (err) {
        console.error('Failed to fetch related products:', err);
        setError('Failed to load related products');
        setRelatedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedProducts();
  }, [currentProduct?.adminId, currentProduct?.id, currentProduct?.tag, currentProduct?.color, currentProduct?.price, limit]);

  return {
    relatedProducts,
    loading,
    error,
  };
};
