"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import ScratchCardModal from "@/components/common/ScratchCardModal";

const TopBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScratchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <div className="bg-theme-primary-dark text-theme-heading text-center py-2 px-2 sm:px-4 xl:px-0">
      <div className="relative max-w-frame mx-auto">
        <p className="text-xs sm:text-sm">
          Scratch and Get upto 5% Off{" "}
          <button 
            onClick={handleScratchClick}
            className="underline font-medium hover:opacity-80 transition-opacity"
          >
            Scratch Now
          </button>
        </p>
        <Button
          variant="ghost"
          className="hover:bg-transparent absolute right-0 top-1/2 -translate-y-1/2 w-fit h-fit p-1 hidden sm:flex"
          size="icon"
          type="button"
          aria-label="close banner"
        >
          <Image
            priority
            src="/icons/times.svg"
            height={13}
            width={13}
            alt="close banner"
          />
        </Button>
      </div>
      
      {/* Scratch Card Modal */}
      <ScratchCardModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default TopBanner;
