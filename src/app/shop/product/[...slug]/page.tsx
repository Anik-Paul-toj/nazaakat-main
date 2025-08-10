"use client";

import {
  fallbackNewArrivalsData,
  relatedProductData,
  fallbackTopSellingData,
} from "@/data/demoData";
import ProductListSec from "@/components/common/ProductListSec";
import BreadcrumbProduct from "@/components/product-page/BreadcrumbProduct";
import Header from "@/components/product-page/Header";
import Tabs from "@/components/product-page/Tabs";
import { Product } from "@/types/product.types";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";
import { useRelatedProducts } from "@/lib/hooks/useRelatedProducts";
import RelatedProductsSkeleton from "@/components/product-page/RelatedProductsSkeleton";

const staticData: Product[] = [
  ...fallbackNewArrivalsData,
  ...fallbackTopSellingData,
  ...relatedProductData,
];

export default function ProductPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const [productData, setProductData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const productId = params.slug[0];

  // Fetch related products from database
  const { relatedProducts, loading: relatedLoading } = useRelatedProducts(productData || undefined, 4);

  // Use database recommendations if available, otherwise fallback to static data
  const displayRelatedProducts = relatedProducts.length > 0 ? relatedProducts : relatedProductData;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // First try to find in static data
        const staticProduct = staticData.find(
          (product) => 
            product.adminId === productId || 
            product.id === Number(productId) ||
            product.id.toString() === productId
        );

        if (staticProduct) {
          setProductData(staticProduct);
          setLoading(false);
          return;
        }

        // If not found in static data, try API (for MongoDB products)
        if (/^[0-9a-fA-F]{24}$/.test(productId)) {
          // Only try API if it looks like a MongoDB ObjectId
          const response = await fetch(`/api/products/${productId}?t=${Date.now()}`, {
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache'
            }
          });
          if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) {
              console.log('API Product Data:', result.data); // Debug log
              
              // Transform API product to match our Product type
              const actualPrice = result.data.discountedPrice ?? result.data.price ?? result.data.mrp;
              const discountAmount = result.data.mrp - actualPrice;
              
              const apiProduct: Product = {
                id: Number(result.data._id.slice(-6)) || Math.floor(Math.random() * 1000000), // Generate numeric ID from ObjectId
                adminId: result.data._id,
                title: result.data.name,
                srcUrl: result.data.photos?.[0]?.secure_url || result.data.photos?.[0]?.url || result.data.imageUrl || '/images/Demo.jpg',
                gallery: result.data.photos?.map((photo: { secure_url?: string; url?: string }) => photo.secure_url || photo.url) || [result.data.imageUrl] || ['/images/Demo.jpg'],
                price: result.data.mrp,
                discount: {
                  amount: result.data.mrp - result.data.discountedPrice,
                  percentage: result.data.discountPercentage || 0,
                },
                rating: result.data.rating || 4.5,
                color: result.data.color,
                tag: result.data.tag as 'Pendant' | 'Bracelets' | 'Jhumkas' | 'Others',
                bestSelling: result.data.bestSelling,
                description: result.data.description,
              };
              
              console.log('Transformed Product:', apiProduct); // Debug log
              setProductData(apiProduct);
            } else {
              setProductData(null);
            }
          } else {
            setProductData(null);
          }
        } else {
          setProductData(null);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setProductData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent mx-auto mb-4" />
          <p className="text-theme-heading">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!productData?.title) {
    notFound();
  }

  return (
    <main>
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <hr className="h-[1px] border-t-black/10 mb-5 sm:mb-6" />
        <BreadcrumbProduct title={productData?.title ?? "product"} />
        <section className="mb-11">
          <Header data={productData} />
        </section>
        <Tabs product={productData} />
      </div>
      <div className="mb-[50px] sm:mb-20">
        {relatedLoading && displayRelatedProducts.length === 0 ? (
          <RelatedProductsSkeleton />
        ) : (
          <ProductListSec 
            title="You might also like" 
            data={displayRelatedProducts}
          />
        )}
      </div>
    </main>
  );
}
