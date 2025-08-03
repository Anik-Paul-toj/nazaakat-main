"use client";

import React, { useState, useEffect } from "react";
import CategoriesSection from "@/components/shop-page/filters/CategoriesSection";
import ColorsSection from "@/components/shop-page/filters/ColorsSection";
import PriceSection from "@/components/shop-page/filters/PriceSection";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export type FilterState = {
  priceRange: number[];
  color: string;
};

type FiltersProps = {
  onFiltersChange?: (filters: FilterState) => void;
};

const Filters: React.FC<FiltersProps> = ({ onFiltersChange }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [100, 1000],
    color: "",
  });

  // Update filters when URL params change
  useEffect(() => {
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const color = searchParams.get('color');
    
    setFilters({
      priceRange: [
        minPrice ? parseInt(minPrice) : 100,
        maxPrice ? parseInt(maxPrice) : 1000
      ],
      color: color || "",
    });
  }, [searchParams]);

  const handlePriceChange = (priceRange: number[]) => {
    setFilters(prev => ({ ...prev, priceRange }));
  };

  const handleColorChange = (color: string) => {
    setFilters(prev => ({ ...prev, color }));
  };

  const handleApplyFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    // Set price range
    if (filters.priceRange[0] !== 100) {
      params.set('minPrice', filters.priceRange[0].toString());
    } else {
      params.delete('minPrice');
    }
    
    if (filters.priceRange[1] !== 1000) {
      params.set('maxPrice', filters.priceRange[1].toString());
    } else {
      params.delete('maxPrice');
    }
    
    // Set color
    if (filters.color) {
      params.set('color', filters.color);
    } else {
      params.delete('color');
    }
    
    // Reset to page 1 when filters change
    params.delete('page');
    
    const newUrl = `${pathname}?${params.toString()}`;
    router.push(newUrl);
    
    // Notify parent component
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  };

  const handleClearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('minPrice');
    params.delete('maxPrice');
    params.delete('color');
    params.delete('page');
    
    const newUrl = `${pathname}?${params.toString()}`;
    router.push(newUrl);
    
    setFilters({
      priceRange: [100, 1000],
      color: "",
    });
  };

  return (
    <>
      <hr className="border-t-theme-primary-dark" />
      <CategoriesSection />
      <hr className="border-t-theme-primary-dark" />
      <PriceSection 
        value={filters.priceRange}
        onChange={handlePriceChange}
      />
      <hr className="border-t-theme-primary-dark" />
      <ColorsSection 
        selected={filters.color}
        onSelectionChange={handleColorChange}
      />
      <div className="space-y-2">
        <Button
          type="button"
          onClick={handleApplyFilter}
          className="bg-theme-primary-dark w-full rounded-full text-sm font-medium py-4 h-12 text-theme-heading hover:bg-theme-primary-dark/80 transition-colors"
        >
          Apply Filter
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleClearFilters}
          className="w-full rounded-full text-sm font-medium py-4 h-12 border-theme-primary-dark text-theme-primary-dark hover:bg-theme-primary-dark/10 transition-colors"
        >
          Clear Filters
        </Button>
      </div>
    </>
  );
};

export default Filters;
