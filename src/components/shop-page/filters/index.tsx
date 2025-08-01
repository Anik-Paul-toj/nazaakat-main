"use client";

import React from "react";
import CategoriesSection from "@/components/shop-page/filters/CategoriesSection";
import ColorsSection from "@/components/shop-page/filters/ColorsSection";
import PriceSection from "@/components/shop-page/filters/PriceSection";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const Filters = () => {
  const router = useRouter();

  const handleApplyFilter = () => {
    // For now, just refresh the page to apply filters
    // In a real implementation, you would collect filter states and update URL params
    router.refresh();
  };

  return (
    <>
      <hr className="border-t-theme-primary-dark" />
      <CategoriesSection />
      <hr className="border-t-theme-primary-dark" />
      <PriceSection />
      <hr className="border-t-theme-primary-dark" />
      <ColorsSection />
      <Button
        type="button"
        onClick={handleApplyFilter}
        className="bg-theme-primary-dark w-full rounded-full text-sm font-medium py-4 h-12 text-theme-heading hover:bg-theme-primary-dark/80 transition-colors"
      >
        Apply Filter
      </Button>
    </>
  );
};

export default Filters;
