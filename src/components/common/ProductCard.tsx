import React from "react";
import Rating from "../ui/Rating";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product.types";

type ProductCardProps = {
  data: Product;
};

const ProductCard = ({ data }: ProductCardProps) => {
  // Generate product URL - use adminId if available, otherwise use regular id
  const productUrl = data.adminId 
    ? `/shop/product/${data.adminId}/${data.title.split(" ").join("-")}`
    : `/shop/product/${data.id}/${data.title.split(" ").join("-")}`;

  return (
    <Link
      href={productUrl}
      className="flex flex-col items-start aspect-auto group"
    >
      <div className="bg-theme-primary-light rounded-[13px] lg:rounded-[20px] w-full lg:max-w-[295px] aspect-square mb-2.5 xl:mb-4 overflow-hidden relative">
        <Image
          src={data.srcUrl}
          width={295}
          height={298}
          className="rounded-md w-full h-full object-contain group-hover:scale-110 transition-all duration-500"
          alt={data.title}
          priority
        />
        {/* Best Selling Badge */}
        {data.bestSelling && (
          <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            ★ Best Seller
          </div>
        )}
        {/* Tag Badge */}
        {data.tag && (
          <div className="absolute top-2 right-2 bg-theme-primary-dark text-theme-heading text-xs px-2 py-1 rounded-full font-medium">
            {data.tag}
          </div>
        )}
      </div>
      <strong className="text-theme-heading xl:text-xl group-hover:text-theme-primary-darker transition-colors">
        {data.title}
      </strong>
      
      {/* Color Display */}
      {data.color && (
        <div className="flex items-center gap-2 mt-1">
          <div 
            className="w-4 h-4 rounded-full border border-gray-300"
            style={{ 
              backgroundColor: data.color.toLowerCase().includes('gold') ? '#FFD700' :
                             data.color.toLowerCase().includes('silver') ? '#C0C0C0' :
                             data.color.toLowerCase().includes('rose') ? '#B76E79' :
                             data.color.toLowerCase().includes('white') ? '#FFFFFF' :
                             data.color.toLowerCase().includes('black') ? '#000000' :
                             '#E6D7C4'
            }}
          />
          <span className="text-sm text-theme-heading/60 capitalize">{data.color}</span>
        </div>
      )}
      
      <div className="flex items-end mb-1 xl:mb-2">
        <Rating
          initialValue={data.rating}
          allowFraction
          SVGclassName="inline-block"
          emptyClassName="fill-gray-50"
          size={19}
          readonly
        />
        <span className="text-black text-xs xl:text-sm ml-[11px] xl:ml-[13px] pb-0.5 xl:pb-0">
          {data.rating.toFixed(1)}
          <span className="text-black/60">/5</span>
        </span>
      </div>
      <div className="flex items-center space-x-[5px] xl:space-x-2.5">
        {data.discount.percentage > 0 ? (
          <span className="font-bold text-black text-xl xl:text-2xl">
            {`₹${Math.round(
              data.price - (data.price * data.discount.percentage) / 100
            )}`}
          </span>
        ) : data.discount.amount > 0 ? (
          <span className="font-bold text-black text-xl xl:text-2xl">
            {`₹${data.price - data.discount.amount}`}
          </span>
        ) : (
          <span className="font-bold text-black text-xl xl:text-2xl">
            ₹{data.price}
          </span>
        )}
        {data.discount.percentage > 0 && (
          <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
            ₹{data.price}
          </span>
        )}
        {data.discount.amount > 0 && (
          <span className="font-bold text-black/40 line-through text-xl xl:text-2xl">
            ₹{data.price}
          </span>
        )}
        {data.discount.percentage > 0 ? (
          <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
            {`-${data.discount.percentage}%`}
          </span>
        ) : (
          data.discount.amount > 0 && (
            <span className="font-medium text-[10px] xl:text-xs py-1.5 px-3.5 rounded-full bg-[#FF3333]/10 text-[#FF3333]">
              {`-₹${data.discount.amount}`}
            </span>
          )
        )}
      </div>
      
      {/* Description Preview */}
      {data.description && (
        <p className="text-sm text-theme-heading/60 mt-2 line-clamp-2">
          {data.description}
        </p>
      )}
    </Link>
  );
};

export default ProductCard;
