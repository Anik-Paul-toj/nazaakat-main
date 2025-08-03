"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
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
import { useProducts } from "@/lib/hooks/useProducts";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";
import { Product } from "@/types/product.types";
import { outfit } from "@/styles/fonts";
import { cn } from "@/lib/utils";

export default function ShopPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  const pageParam = searchParams.get('page');
  const bestsellersParam = searchParams.get('bestsellers');
  const newArrivalsParam = searchParams.get('new-arrivals');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const colorFilter = searchParams.get('color');
  
  const { products, loading } = useProducts(category || undefined, searchQuery || undefined);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("most-popular");
  const itemsPerPage = 9; // 3x3 grid
  
  // Set current page from URL param on mount and when pageParam changes
  useEffect(() => {
    const page = pageParam ? parseInt(pageParam, 10) : 1;
    const validPage = page > 0 ? page : 1;
    setCurrentPage(validPage);
  }, [pageParam]);

  // When filters change, reset to page 1 by updating URL
  useEffect(() => {
    // Reset to page 1 when any filter changes (except on initial load)
    const params = new URLSearchParams(searchParams.toString());
    const hasFilters = category || searchQuery || bestsellersParam || newArrivalsParam || minPrice || maxPrice || colorFilter;
    
    // Only reset page if we have filters and we're not already on page 1
    if (hasFilters && pageParam && pageParam !== '1') {
      params.delete('page');
      const newUrl = `${pathname}?${params.toString()}`;
      router.replace(newUrl);
    }
  }, [category, searchQuery, bestsellersParam, newArrivalsParam, minPrice, maxPrice, colorFilter, pathname, router]);
  
  // Filter products based on category, bestsellers, new arrivals, price, and color
  const getFilteredProducts = (): Product[] => {
    let baseProducts: Product[];
    
    if (!category && !bestsellersParam && !newArrivalsParam) {
      // Show all products if no filters
      baseProducts = products.length > 0 ? products : [
        ...relatedProductData.slice(1, 4),
        ...fallbackNewArrivalsData.slice(1, 4),
        ...fallbackTopSellingData.slice(1, 4),
      ];
    } else if (bestsellersParam === 'true') {
      // Filter for bestsellers only
      baseProducts = products.length > 0 
        ? products.filter(product => product.bestSelling) 
        : fallbackTopSellingData.slice(1, 4); // Use fallback bestselling data
    } else if (newArrivalsParam === 'true') {
      // Filter for new arrivals (products with adminId indicating they're from admin portal)
      // or use fallback new arrivals data
      baseProducts = products.length > 0 
        ? products
            .filter(product => product.adminId) // Products from admin portal are considered new
            .sort((a, b) => new Date(b.adminId || '').getTime() - new Date(a.adminId || '').getTime()) // Sort by newest first
            .slice(0, 12) // Limit to 12 newest items
        : fallbackNewArrivalsData.slice(1, 4); // Use fallback new arrivals data
    } else {
      // Products are already filtered by category through the hook
      baseProducts = products.length > 0 ? products : [
        ...relatedProductData.slice(1, 4),
        ...fallbackNewArrivalsData.slice(1, 4),
        ...fallbackTopSellingData.slice(1, 4),
      ];
    }
    
    // Apply price filter
    if (minPrice || maxPrice) {
      const minPriceNum = minPrice ? parseInt(minPrice) : 0;
      const maxPriceNum = maxPrice ? parseInt(maxPrice) : Infinity;
      
      baseProducts = baseProducts.filter(product => {
        const finalPrice = product.discount?.percentage 
          ? product.price * (1 - product.discount.percentage / 100) 
          : product.price;
        return finalPrice >= minPriceNum && finalPrice <= maxPriceNum;
      });
    }
    
    // Apply color filter
    if (colorFilter) {
      baseProducts = baseProducts.filter(product => {
        // Check if product has color information (you may need to add this to your product type)
        // For now, we'll do a simple title/description search
        const productText = `${product.title} ${product.description || ''}`.toLowerCase();
        const searchColor = colorFilter.toLowerCase().replace(' ', '');
        
        // Handle common color variations
        const colorMap: { [key: string]: string[] } = {
          'gold': ['gold', 'golden'],
          'silver': ['silver', 'sterling'],
          'rosegold': ['rose gold', 'rose-gold', 'rosegold', 'pink gold'],
          'whitegold': ['white gold', 'white-gold', 'whitegold'],
          'black': ['black', 'onyx', 'dark'],
          'brown': ['brown', 'bronze', 'copper'],
          'green': ['green', 'emerald'],
          'blue': ['blue', 'sapphire'],
          'pink': ['pink', 'rose'],
          'purple': ['purple', 'amethyst', 'violet']
        };
        
        const searchTerms = colorMap[searchColor] || [colorFilter.toLowerCase()];
        return searchTerms.some(term => productText.includes(term));
      });
    }
    
    return baseProducts;
  };

  const filteredProducts = getFilteredProducts();
  
  // Sort products based on selected sort option
  const getSortedProducts = (products: Product[]) => {
    const sortedProducts = [...products]; // Create a copy to avoid mutating original array
    
    switch (sortBy) {
      case "low-price":
        return sortedProducts.sort((a, b) => {
          const priceA = a.discount?.percentage ? a.price * (1 - a.discount.percentage / 100) : a.price;
          const priceB = b.discount?.percentage ? b.price * (1 - b.discount.percentage / 100) : b.price;
          return priceA - priceB;
        });
      case "high-price":
        return sortedProducts.sort((a, b) => {
          const priceA = a.discount?.percentage ? a.price * (1 - a.discount.percentage / 100) : a.price;
          const priceB = b.discount?.percentage ? b.price * (1 - b.discount.percentage / 100) : b.price;
          return priceB - priceA;
        });
      case "most-popular":
      default:
        return sortedProducts.sort((a, b) => {
          // Prioritize bestselling products first
          if (a.bestSelling && !b.bestSelling) {
            return -1; // a comes first
          }
          if (!a.bestSelling && b.bestSelling) {
            return 1; // b comes first
          }
          
          // If both are bestsellers or both are not, sort by rating first
          if (a.rating !== b.rating) {
            return b.rating - a.rating; // Higher rating first
          }
          
          // If ratings are equal, sort by price (lower first for popularity)
          const priceA = a.discount?.percentage ? a.price * (1 - a.discount.percentage / 100) : a.price;
          const priceB = b.discount?.percentage ? b.price * (1 - b.discount.percentage / 100) : b.price;
          return priceA - priceB;
        });
    }
  };

  const sortedProducts = getSortedProducts(filteredProducts);
  const categoryTitle = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Jewelry Collection';
  const searchTitle = searchQuery ? `Search results for "${searchQuery}"` : '';
  const bestsellersTitle = bestsellersParam === 'true' ? 'Bestsellers' : '';
  const newArrivalsTitle = newArrivalsParam === 'true' ? 'New Arrivals' : '';
  const pageTitle = searchQuery ? searchTitle : 
                   (bestsellersParam === 'true' ? bestsellersTitle : 
                   (newArrivalsParam === 'true' ? newArrivalsTitle : categoryTitle));

  // Pagination calculations
  const totalProducts = sortedProducts.length;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  // Update URL with new page (URL param drives currentPage)
  const updatePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) {
      params.delete('page');
    } else {
      params.set('page', page.toString());
    }
    const newUrl = `${pathname}?${params.toString()}`;
    router.push(newUrl);
    // setCurrentPage will be handled by useEffect when pageParam changes
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const showPages = 5; // Number of page buttons to show
    
    if (totalPages <= showPages) {
      // Show all pages if total is less than or equal to showPages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Calculate start and end pages
      let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
      let endPage = startPage + showPages - 1;
      
      if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - showPages + 1);
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  // Handle sort change
  const handleSortChange = (value: string) => {
    setSortBy(value);
  };

  // Show loading state
  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent mx-auto mb-4" />
          <p className="text-theme-heading">Give it a sec - You&apos;ll stare</p>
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
                <h1 className={cn([
                  outfit.className,
                  "font-black text-2xl md:text-[32px]"
                ])}>{pageTitle}</h1>
                <MobileFilters />
              </div>
              <div className="flex flex-col sm:items-center sm:flex-row">
                <span className="text-sm md:text-base text-black/60 mr-3">
                  {totalProducts > 0 
                    ? `Showing ${startIndex + 1}-${Math.min(endIndex, totalProducts)} of ${totalProducts} Products`
                    : "0 Products"
                  }
                </span>
                <div className="flex items-center">
                  Sort by:{" "}
                  <Select value={sortBy} onValueChange={handleSortChange}>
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
                    <p className="text-gray-500 text-lg mb-4">No products found for &ldquo;{searchQuery}&rdquo;</p>
                    <p className="text-gray-400">Try searching with different keywords</p>
                  </>
                ) : (
                  <>
                    <p className="text-gray-500 text-lg mb-4">No products found in this category</p>
                    <p className="text-gray-400">Sorry, no products are available at the moment.</p>
                  </>
                )}
              </div>
            ) : (
              <div className="w-full grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} data={product} />
                ))}
              </div>
            )}
            
            {/* Only show pagination if there are products and multiple pages */}
            {totalProducts > 0 && totalPages > 1 && (
              <>
                <hr className="border-t-black/10" />
                <nav
                  role="navigation"
                  aria-label="pagination"
                  className="mx-auto flex w-full justify-between"
                >
                  <button
                    onClick={() => updatePage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-1 px-2.5 h-9 border border-black/10 rounded-lg text-sm font-medium transition-colors
                      ${currentPage === 1 
                        ? 'opacity-50 cursor-not-allowed bg-gray-50' 
                        : 'hover:bg-gray-50 cursor-pointer'
                      }`}
                  >
                    <svg className="h-4 w-4 hidden xs:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="xs:ml-2">Previous</span>
                  </button>
                  
                  <div className="flex flex-row items-center gap-1">
                    {getPageNumbers().map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => updatePage(pageNum)}
                        className={`h-9 w-9 flex items-center justify-center text-sm font-medium rounded-lg transition-colors
                          ${currentPage === pageNum 
                            ? 'bg-black text-white' 
                            : 'text-black/50 hover:bg-gray-50 cursor-pointer'
                          }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    
                    {/* Show ellipsis and last page if needed */}
                    {totalPages > 5 && getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                      <>
                        <span className="flex h-9 w-9 items-center justify-center text-black/50 font-medium text-sm">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 3c.553 0 1 .448 1 1s-.447 1-1 1-1-.448-1-1 .447-1 1-1zm0 7c.553 0 1 .448 1 1s-.447 1-1 1-1-.448-1-1 .447-1 1-1zm0 7c.553 0 1 .448 1 1s-.447 1-1 1-1-.448-1-1 .447-1 1-1z"/>
                          </svg>
                        </span>
                        <button
                          onClick={() => updatePage(totalPages)}
                          className="h-9 w-9 flex items-center justify-center text-sm font-medium text-black/50 hover:bg-gray-50 cursor-pointer rounded-lg"
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  <button
                    onClick={() => updatePage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-1 px-2.5 h-9 border border-black/10 rounded-lg text-sm font-medium transition-colors
                      ${currentPage === totalPages 
                        ? 'opacity-50 cursor-not-allowed bg-gray-50' 
                        : 'hover:bg-gray-50 cursor-pointer'
                      }`}
                  >
                    <span className="xs:mr-2">Next</span>
                    <svg className="h-4 w-4 hidden xs:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
