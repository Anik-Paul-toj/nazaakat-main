"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Product } from "@/types/product.types";
import { useAuthContext } from "@/lib/context/AuthContext";
import { useWishlist } from "@/lib/hooks/useWishlist";
import { useRouter } from "next/navigation";

const AddToCardSection = ({ data }: { data: Product }) => {
  const { isAuthenticated } = useAuthContext();
  const { addProduct, removeProduct, isInWishlist } = useWishlist();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToWishlist = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setIsLoading(true);
    try {
      // Use adminId for database products (MongoDB ObjectId), fallback to id for static products
      const productId = data.adminId || data.id.toString();
      if (isInWishlist(productId)) {
        await removeProduct(productId);
      } else {
        await addProduct(productId);
      }
    } catch (error) {
      console.error('Wishlist error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrderNow = () => {
    // Calculate the final price (discounted price if available, otherwise original price)
    let finalPrice = data.price;
    if (data.discount.percentage > 0) {
      finalPrice = Math.round(data.price - (data.price * data.discount.percentage) / 100);
    } else if (data.discount.amount > 0) {
      finalPrice = data.price - data.discount.amount;
    }
    
    const message = `Hi! I'm interested in ordering the ${data.title}. Price: ₹${finalPrice}. Please let me know the availability and delivery details.`;
    const whatsappURL = `https://wa.me/918240908096?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="fixed md:relative w-full bg-white border-t md:border-none border-black/5 bottom-0 left-0 p-4 md:p-0 z-10 flex items-center gap-3 justify-center">
      <motion.button
        type="button"
        className={`font-medium rounded-full px-6 py-3 md:py-4 text-sm md:text-base transition-all flex-1 ${
          isInWishlist(data.adminId || data.id.toString()) 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-black hover:bg-black/80 text-white'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={handleAddToWishlist}
        disabled={isLoading}
        whileTap={{ 
          scale: 0.95,
          backgroundColor: isInWishlist(data.adminId || data.id.toString()) ? "#dc2626" : "#1a1a1a" 
        }}
        whileHover={{ 
          scale: isLoading ? 1 : 1.02,
          transition: { duration: 0.2 }
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 25 
        }}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            {isInWishlist(data.adminId || data.id.toString()) ? 'Removing...' : 'Adding...'}
          </div>
        ) : (
          <>
            {isInWishlist(data.adminId || data.id.toString()) ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                Remove from Wishlist
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                Add to Wishlist
              </div>
            )}
          </>
        )}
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
