import React from "react";
import CategoriesSection from "@/components/shop-page/filters/CategoriesSection";
import ColorsSection from "@/components/shop-page/filters/ColorsSection";
import PriceSection from "@/components/shop-page/filters/PriceSection";
import { Button } from "@/components/ui/button";

const Filters = () => {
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
        className="bg-theme-primary-dark w-full rounded-full text-sm font-medium py-4 h-12 text-theme-heading"
      >
        Apply Filter
      </Button>
    </>
  );
};

export default Filters;
