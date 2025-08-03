"use client";

import React from "react";
import { PiTrashFill } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  CartItem,
  remove,
} from "@/lib/features/carts/cartsSlice";
import { useAppDispatch } from "@/lib/hooks/redux";
import { outfit } from "@/styles/fonts";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  data: CartItem;
};

const ProductCard = ({ data }: ProductCardProps) => {
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-start space-x-4">
      <Link
        href={`/shop/product/${data.id}/${data.name.split(" ").join("-")}`}
        className="bg-theme-primary-light rounded-lg w-full min-w-[100px] max-w-[100px] sm:max-w-[124px] aspect-square overflow-hidden"
      >
        <Image
          src={data.srcUrl}
          width={124}
          height={124}
          className="rounded-md w-full h-full object-cover hover:scale-110 transition-all duration-500"
          alt={data.name}
          priority
        />
      </Link>
      <div className="flex w-full self-stretch flex-col">
        <div className="flex items-center justify-between">
          <Link
            href={`/shop/product/${data.id}/${data.name.split(" ").join("-")}`}
            className={cn([
              outfit.className,
              "text-theme-heading font-black text-base xl:text-xl"
            ])}
          >
            {data.name}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 md:h-9 md:w-9"
            onClick={() =>
              dispatch(
                remove({
                  id: data.id,
                  attributes: data.attributes,
                  quantity: data.quantity,
                })
              )
            }
          >
            <PiTrashFill className="text-xl md:text-2xl text-red-600" />
          </Button>
        </div>
        <div className="mb-auto -mt-1.5">
          <span className="text-black text-xs md:text-sm mr-1">Color:</span>
          <span className="text-black/60 text-xs md:text-sm">
            {data.attributes[0]}
          </span>
        </div>
        <div className="flex items-center flex-wrap justify-between">
          <div className="flex items-center space-x-[5px] xl:space-x-2.5">
            {data.discount.percentage > 0 ? (
              <>
                <span className="font-bold text-black text-xl xl:text-2xl">
                  {`₹${Math.round(
                    data.price - (data.price * data.discount.percentage) / 100
                  )}`}
                </span>
                <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
                  ₹{data.price}
                </span>
                <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
                  {`-${data.discount.percentage}%`}
                </span>
              </>
            ) : data.discount.amount > 0 ? (
              <>
                <span className="font-bold text-black text-xl xl:text-2xl">
                  {`₹${data.price - data.discount.amount}`}
                </span>
                <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
                  ₹{data.price}
                </span>
                <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
                  {`-₹${data.discount.amount}`}
                </span>
              </>
            ) : (
              <span className="font-bold text-black text-xl xl:text-2xl">
                ₹{data.price}
              </span>
            )}
          </div>
          <Button
            type="button"
            className="bg-[#F5F5DC] hover:bg-[#F5F5DC]/80 text-black rounded-full px-6 py-2 text-sm transition-all"
            onClick={() => {
              const message = `Hi! I'm interested in ordering the ${data.name}. Price: ₹${data.price}. Please let me know the availability and delivery details.`;
              const whatsappURL = `https://wa.me/918240908096?text=${encodeURIComponent(message)}`;
              window.open(whatsappURL, '_blank');
            }}
          >
            Order Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
