"use client";

import ProductListSec from "@/components/common/ProductListSec";
import Brands from "@/components/homepage/Brands";
import DressStyle from "@/components/homepage/DressStyle";
import Header from "@/components/homepage/Header";
import Reviews from "@/components/homepage/Reviews";
import { useProducts } from "@/lib/hooks/useProducts";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";
import { fallbackNewArrivalsData, fallbackTopSellingData, reviewsData } from "@/data/demoData";

export default function Home() {
  const { newArrivals, topSelling, loading, error, refreshProducts } = useProducts();

  // Use admin data if available, otherwise fallback to demo data
  const displayNewArrivals = newArrivals.length > 0 ? newArrivals : fallbackNewArrivalsData;
  const displayTopSelling = topSelling.length > 0 ? topSelling : fallbackTopSellingData;

  // Show loading state only briefly, then show fallback data
  if (loading && newArrivals.length === 0 && !error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent mx-auto mb-4" />
          <p className="text-theme-heading">Beauty&apos;s in the buffer...</p>
        </div>
      </div>
    );
  }

  // Always show the page with fallback data if API fails
  return (
    <>
      <Header />
      <Brands />
      <main className="my-[50px] sm:my-[72px]">
        <ProductListSec
          title="NEW ARRIVALS"
          data={displayNewArrivals}
          viewAllLink="/shop#new-arrivals"
        />
        <div className="max-w-frame mx-auto px-4 xl:px-0">
          <hr className="h-[1px] border-t-theme-primary-dark my-10 sm:my-16" />
        </div>
        <div className="mb-[50px] sm:mb-20">
          <ProductListSec
            title="top selling"
            data={displayTopSelling}
            viewAllLink="/shop#top-selling"
          />
        </div>
        <div className="mb-[50px] sm:mb-20">
          <DressStyle />
        </div>
        <Reviews data={reviewsData} />
      </main>
    </>
  );
}