"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";

type PriceSectionProps = {
  value: number[];
  onChange: (priceRange: number[]) => void;
};

const PriceSection: React.FC<PriceSectionProps> = ({ value, onChange }) => {
  return (
    <Accordion type="single" collapsible defaultValue="filter-price">
      <AccordionItem value="filter-price" className="border-none">
        <AccordionTrigger className="text-black font-bold text-xl hover:no-underline p-0 py-0.5">
          Price
        </AccordionTrigger>
        <AccordionContent className="pt-4 pb-2" contentClassName="overflow-visible">
          <div className="px-2">
            <Slider
              value={value}
              onValueChange={onChange}
              min={100}
              max={1000}
              step={50}
              label="₹"
            />
            <div className="flex justify-between mt-4 text-sm text-gray-600">
              <span>₹{value[0]}</span>
              <span>₹{value[1]}</span>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default PriceSection;
