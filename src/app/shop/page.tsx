"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import BreadcrumbShop from "@/components/shop-page/BreadcrumbShop";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import MobileFilters from "@/components/shop-page/filters/MobileFilters";
import Filters from "@/components/shop-page/filters";
import { FiSliders } from "react-icons/fi";
import { fallbackNewArrivalsData, relatedProductData, fallbackTopSellingData } from "@/data/demoData";
import ProductCard from "@/components/common/ProductCard";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useProducts } from "@/lib/hooks/useProducts";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";
import { Product } from "@/types/product.types";

export default function ShopPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  const { products, loading, error } = useProducts(category || undefined, searchQuery || undefined);
  
  // Filter products based on category
  const getFilteredProducts = (): Product[] => {
    if (!category) {
      // Show all products if no category filter
      return products.length > 0 ? products : [
        ...relatedProductData.slice(1, 4),
        ...fallbackNewArrivalsData.slice(1, 4),
        ...fallbackTopSellingData.slice(1, 4),
      ];
    }
    
    // Products are already filtered by the hook, just return them
    return products.length > 0 ? products : [
      ...relatedProductData.slice(1, 4),
      ...fallbackNewArrivalsData.slice(1, 4),
      ...fallbackTopSellingData.slice(1, 4),
    ];
  };

  const filteredProducts = getFilteredProducts();
  const categoryTitle = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Jewelry Collection';
  const searchTitle = searchQuery ? `Search results for "${searchQuery}"` : '';
  const pageTitle = searchQuery ? searchTitle : categoryTitle;

  // Show loading state
  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent mx-auto mb-4" />
          <p className="text-theme-heading">Loading beautiful jewellery...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="pb-20">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <hr className="h-[1px] border-t-black/10 mb-5 sm:mb-6" />
        <BreadcrumbShop />
        <div className="flex md:space-x-5 items-start">
          <div className="hidden md:block min-w-[295px] max-w-[295px] border border-black/10 rounded-[20px] px-5 md:px-6 py-5 space-y-5 md:space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-bold text-black text-xl">Filters</span>
              <FiSliders className="text-2xl text-black/40" />
            </div>
            <Filters />
          </div>
          <div className="flex flex-col w-full space-y-5">
            <div className="flex flex-col lg:flex-row lg:justify-between">
              <div className="flex items-center justify-between">
                <h1 className="font-bold text-2xl md:text-[32px]">{pageTitle}</h1>
                <MobileFilters />
              </div>
              <div className="flex flex-col sm:items-center sm:flex-row">
                <span className="text-sm md:text-base text-black/60 mr-3">
                  Showing {filteredProducts.length} Products
                </span>
                <div className="flex items-center">
                  Sort by:{" "}
                  <Select defaultValue="most-popular">
                    <SelectTrigger className="font-medium text-sm px-1.5 sm:text-base w-fit text-black bg-transparent shadow-none border-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="most-popular">Most Popular</SelectItem>
                      <SelectItem value="low-price">Low Price</SelectItem>
                      <SelectItem value="high-price">High Price</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                {searchQuery ? (
                  <>
                    <p className="text-gray-500 text-lg mb-4">No products found for "{searchQuery}"</p>
                    <p className="text-gray-400">Try searching with different keywords</p>
                  </>
                ) : (
                  <>
                    <p className="text-gray-500 text-lg mb-4">No products found in this category</p>
                    <p className="text-gray-400">Try adding products through the admin portal</p>
                  </>
                )}
              </div>
            ) : (
              <div className="w-full grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} data={product} />
                ))}
              </div>
            )}
            
            <hr className="border-t-black/10" />
            <Pagination className="justify-between">
              <PaginationPrevious href="#" className="border border-black/10" />
              <PaginationContent>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                    isActive
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                  >
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem className="hidden lg:block">
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                  >
                    3
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis className="text-black/50 font-medium text-sm" />
                </PaginationItem>
                <PaginationItem className="hidden lg:block">
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                  >
                    8
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem className="hidden sm:block">
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                  >
                    9
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    href="#"
                    className="text-black/50 font-medium text-sm"
                  >
                    10
                  </PaginationLink>
                </PaginationItem>
              </PaginationContent>

              <PaginationNext href="#" className="border border-black/10" />
            </Pagination>
          </div>
        </div>
      </div>
    </main>
  );
}
