"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type ColorsSectionProps = {
  selected: string;
  onSelectionChange: (color: string) => void;
};

const ColorsSection: React.FC<ColorsSectionProps> = ({ selected, onSelectionChange }) => {
  const colors = [
    "Gold",
    "Silver", 
    "Rose Gold",
    "White Gold",
    "Black",
    "Brown",
    "Green",
    "Blue",
    "Pink",
    "Purple"
  ];

  return (
    <Accordion type="single" collapsible defaultValue="filter-colors">
      <AccordionItem value="filter-colors" className="border-none">
        <AccordionTrigger className="text-black font-bold text-xl hover:no-underline p-0 py-0.5">
          Colors
        </AccordionTrigger>
        <AccordionContent className="pt-4 pb-0">
          <div className="flex flex-wrap gap-2">
            {colors.map((color, index) => (
              <button
                key={index}
                type="button"
                className={cn([
                  "px-3 py-2 rounded-full border text-sm font-medium transition-all",
                  selected === color
                    ? "bg-theme-primary-dark text-theme-heading border-theme-primary-dark"
                    : "bg-white text-black border-gray-300 hover:border-theme-primary-dark"
                ])}
                onClick={() => onSelectionChange(color === selected ? "" : color)}
              >
                {color}
              </button>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ColorsSection;
