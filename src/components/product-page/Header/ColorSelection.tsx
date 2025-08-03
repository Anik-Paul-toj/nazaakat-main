"use client";

import {
  Color,
  setColorSelection,
} from "@/lib/features/products/productsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product.types";
import React from "react";

interface ColorSelectionProps {
  product: Product;
}

const ColorSelection = ({ product }: ColorSelectionProps) => {
  const { colorSelection } = useAppSelector(
    (state: RootState) => state.products
  );
  const dispatch = useAppDispatch();

  // Use product color or fallback to default colors
  const colorsData: Color[] = product.color 
    ? [{ name: product.color, code: "bg-gray-200" }]
    : [
        { name: "Brown", code: "bg-[#4F4631]" },
        { name: "Green", code: "bg-[#314F4A]" },
        { name: "Blue", code: "bg-[#31344F]" },
      ];

  return (
    <div className="flex flex-col">
      <span className="text-sm sm:text-base text-black/60 mb-4 font-bold">
        Select Colors
      </span>
      <div className="flex items-center flex-wrap gap-2">
        {colorsData.map((color, index) => (
          <button
            key={index}
            type="button"
            className={cn([
              "px-4 py-2 rounded-full border text-sm font-medium transition-all",
              colorSelection.name === color.name 
                ? "bg-theme-primary-dark text-theme-heading border-theme-primary-dark" 
                : "bg-white text-black border-gray-300 hover:border-theme-primary-dark"
            ])}
            onClick={() => dispatch(setColorSelection(color))}
          >
            {color.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorSelection;
