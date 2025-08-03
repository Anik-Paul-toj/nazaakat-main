"use client";

import React from "react";
import { PiTrashFill } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { useWishlist } from "@/lib/hooks/useWishlist";
import { outfit } from "@/styles/fonts";
import { cn } from "@/lib/utils";

interface WishlistItem {
  _id: string;
  name: string;
  color: string;
  tag: string;
  mrp: number;
  discountedPrice: number;
  photos: Array<{
    public_id: string;
    url: string;
    secure_url: string;
    width?: number;
    height?: number;
    format?: string;
    resource_type?: string;
  }>;
  discountPercentage: number;
}

type WishlistCardProps = {
  data: WishlistItem;
};

const WishlistCard = ({ data }: WishlistCardProps) => {
  const { removeProduct } = useWishlist();

  const handleRemove = async () => {
    await removeProduct(data._id);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="flex items-start space-x-4">
      <Link
        href={`/shop/product/${data._id}/${data.name.split(" ").join("-")}`}
        className="bg-theme-primary-light rounded-lg w-full min-w-[100px] max-w-[100px] sm:max-w-[124px] aspect-square overflow-hidden"
      >
        <Image
          src={data.photos[0]?.secure_url || data.photos[0]?.url || '/placeholder-image.jpg'}
          alt={data.name}
          width={124}
          height={124}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 min-w-0 mr-4">
            <Link 
              href={`/shop/product/${data._id}/${data.name.split(" ").join("-")}`}
              className="hover:text-theme-primary-dark transition-colors"
            >
              <h3 className={cn([
                outfit.className,
                "font-black text-lg sm:text-xl leading-tight text-black truncate"
              ])}>
                {data.name}
              </h3>
            </Link>
            
            <div className="flex items-center gap-2 mt-1 mb-2">
              <span className="text-sm text-black/60 capitalize">
                {data.tag}
              </span>
              <span className="text-sm text-black/40">•</span>
              <span className="text-sm text-black/60 capitalize">
                {data.color}
              </span>
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bold text-lg sm:text-xl text-black">
                {formatPrice(data.discountedPrice)}
              </span>
              {data.mrp > data.discountedPrice && (
                <>
                  <span className="text-sm text-black/40 line-through">
                    {formatPrice(data.mrp)}
                  </span>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">
                    -{data.discountPercentage}%
                  </span>
                </>
              )}
            </div>
          </div>
          
          <Button
            onClick={handleRemove}
            variant="ghost"
            size="icon"
            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full flex-shrink-0"
            title="Remove from wishlist"
          >
            <PiTrashFill className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex gap-2 mt-auto">
          <Button
            className="flex-1 bg-theme-primary hover:bg-theme-primary-dark text-white font-medium py-2 px-4 rounded-lg transition-colors"
            asChild
          >
            <Link href={`/shop/product/${data._id}/${data.name.split(" ").join("-")}`}>
              View Product
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WishlistCard;
