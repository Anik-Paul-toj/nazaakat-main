"use client";

import React from "react";
import * as motion from "framer-motion/client";
import { Product } from "@/types/product.types";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { addToCart } from "@/lib/features/carts/cartsSlice";
import { RootState } from "@/lib/store";

const AddToCardSection = ({ data }: { data: Product }) => {
  const dispatch = useAppDispatch();
  const { colorSelection } = useAppSelector(
    (state: RootState) => state.products
  );

  const handleAddToWishlist = () => {
    dispatch(
      addToCart({
        id: data.id,
        name: data.title,
        srcUrl: data.srcUrl,
        price: data.price,
        attributes: [colorSelection.name],
        discount: data.discount,
        quantity: 1,
      })
    );
  };

  const handleOrderNow = () => {
    const message = `Hi! I'm interested in ordering the ${data.title}. Price: ₹${data.price}. Please let me know the availability and delivery details.`;
    const whatsappURL = `https://wa.me/918240908096?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="fixed md:relative w-full bg-white border-t md:border-none border-black/5 bottom-0 left-0 p-4 md:p-0 z-10 flex items-center gap-3 justify-center">
      <motion.button
        type="button"
        className="bg-black hover:bg-black/80 text-white font-medium rounded-full px-6 py-3 md:py-4 text-sm md:text-base transition-all flex-1"
        onClick={handleAddToWishlist}
        whileTap={{ 
          scale: 0.95,
          backgroundColor: "#1a1a1a" 
        }}
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 25 
        }}
      >
        Add to Wishlist
      </motion.button>
      <motion.button
        type="button"
        className="bg-[#F5F5DC] hover:bg-[#F5F5DC]/80 text-black font-medium rounded-full px-6 py-3 md:py-4 text-sm md:text-base transition-all flex-1"
        onClick={handleOrderNow}
        whileTap={{ 
          scale: 0.95,
          backgroundColor: "#E6E6C2" 
        }}
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 25 
        }}
      >
        Order Now
      </motion.button>
    </div>
  );
};

export default AddToCardSection;
