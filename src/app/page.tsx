"use client";

import ProductListSec from "@/components/common/ProductListSec";
import Brands from "@/components/homepage/Brands";
import DressStyle from "@/components/homepage/DressStyle";
import Header from "@/components/homepage/Header";
import Reviews from "@/components/homepage/Reviews";
import { Product } from "@/types/product.types";
import { Review } from "@/types/review.types";
import { useProducts } from "@/lib/hooks/useProducts";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";

// Fallback demo data
export const fallbackNewArrivalsData: Product[] = [
  {
    id: 1,
    title: "Elegant Resin Pendant",
    srcUrl: "/images/Demo.jpg",
    gallery: ["/images/Demo.jpg", "/images/Demo (2).jpg", "/images/Demo (3).jpg"],
    price: 120,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 4.5,
  },
  {
    id: 2,
    title: "Handcrafted Bracelet",
    srcUrl: "/images/Demo (2).jpg",
    gallery: ["/images/Demo (2).jpg"],
    price: 260,
    discount: {
      amount: 0,
      percentage: 20,
    },
    rating: 3.5,
  },
  {
    id: 3,
    title: "Artistic Jhumka Set",
    srcUrl: "/images/Demo (3).jpg",
    gallery: ["/images/Demo (3).jpg"],
    price: 180,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 4.5,
  },
  {
    id: 4,
    title: "Unique Resin Necklace",
    srcUrl: "/images/Demo (4).jpg",
    gallery: ["/images/Demo (4).jpg", "/images/Demo (5).jpg", "/images/Demo (6).jpg"],
    price: 160,
    discount: {
      amount: 0,
      percentage: 30,
    },
    rating: 4.5,
  },
];

export const fallbackTopSellingData: Product[] = [
  {
    id: 5,
    title: "Designer Resin Earrings",
    srcUrl: "/images/Demo (5).jpg",
    gallery: ["/images/Demo (5).jpg", "/images/Demo (6).jpg", "/images/Demo (7).jpg"],
    price: 232,
    discount: {
      amount: 0,
      percentage: 20,
    },
    rating: 5.0,
  },
  {
    id: 6,
    title: "Handmade Resin Ring",
    srcUrl: "/images/Demo (6).jpg",
    gallery: ["/images/Demo (6).jpg", "/images/Demo (7).jpg", "/images/Demo (8).jpg"],
    price: 145,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 4.0,
  },
  {
    id: 7,
    title: "Artistic Resin Brooch",
    srcUrl: "/images/Demo (7).jpg",
    gallery: ["/images/Demo (7).jpg"],
    price: 80,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 3.0,
  },
  {
    id: 8,
    title: "Elegant Resin Anklet",
    srcUrl: "/images/Demo (8).jpg",
    gallery: ["/images/Demo (8).jpg"],
    price: 210,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 4.5,
  },
];

export const relatedProductData: Product[] = [
  {
    id: 12,
    title: "Vintage Resin Choker",
    srcUrl: "/images/Demo.jpg",
    gallery: ["/images/Demo.jpg", "/images/Demo (2).jpg", "/images/Demo (3).jpg"],
    price: 242,
    discount: {
      amount: 0,
      percentage: 20,
    },
    rating: 4.0,
  },
  {
    id: 13,
    title: "Modern Resin Cuff",
    srcUrl: "/images/Demo (2).jpg",
    gallery: ["/images/Demo (2).jpg", "/images/Demo (3).jpg", "/images/Demo (4).jpg"],
    price: 145,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 3.5,
  },
  {
    id: 14,
    title: "Classic Resin Bangle",
    srcUrl: "/images/Demo (3).jpg",
    gallery: ["/images/Demo (3).jpg"],
    price: 180,
    discount: {
      amount: 0,
      percentage: 0,
    },
    rating: 4.5,
  },
  {
    id: 15,
    title: "Trendy Resin Hoops",
    srcUrl: "/images/Demo (4).jpg",
    gallery: ["/images/Demo (4).jpg"],
    price: 150,
    discount: {
      amount: 0,
      percentage: 30,
    },
    rating: 5.0,
  },
];

export const reviewsData: Review[] = [
  {
    id: 1,
    user: "Aniket D.",
    content:
      '"Finding jewellery that matches my style was always difficult until I discovered Nazaakat. The resin jewellery pieces are absolutely stunning and each piece tells a unique story."',
    rating: 5,
    date: "August 14, 2023",
  },
  {
    id: 2,
    user: "Anik P.",
    content: `"I'm amazed by the quality and craftsmanship of the resin jewellery from Nazaakat. Every piece I've bought has been beautifully handcrafted and exceeded my expectations."`,
    rating: 5,
    date: "August 15, 2023",
  },
  {
    id: 3,
    user: "Aharna C.",
    content: `"This resin necklace is a must-have for anyone who loves unique jewellery. The design is so creative and the craftsmanship is impeccable. I can see Nazaakat's artistic touch in every detail."`,
    rating: 5,
    date: "August 16, 2023",
  },
  {
    id: 4,
    user: "Ishaa G.",
    content: `"As someone who appreciates handmade jewellery, I love how each piece from Nazaakat is unique. The resin jewellery not only looks beautiful but also feels special knowing it's handcrafted with love."`,
    rating: 5,
    date: "August 17, 2023",
  },
  {
    id: 5,
    user: "Priya S.",
    content: `"The resin jewellery from Nazaakat is a perfect blend of creativity and elegance. Each piece is like wearing a work of art that reflects the passion and skill of the creator."`,
    rating: 5,
    date: "August 18, 2023",
  },
  {
    id: 6,
    user: "Riya M.",
    content: `"I absolutely love my resin jewellery from Nazaakat! The designs are unique and the quality is outstanding. As someone who values handmade pieces, I appreciate the attention to detail in every creation."`,
    rating: 5,
    date: "August 19, 2023",
  },
];

export default function Home() {
  const { newArrivals, topSelling, loading, error } = useProducts();

  // Use admin data if available, otherwise fallback to demo data
  const displayNewArrivals = newArrivals.length > 0 ? newArrivals : fallbackNewArrivalsData;
  const displayTopSelling = topSelling.length > 0 ? topSelling : fallbackTopSellingData;

  // Show loading state only briefly, then show fallback data
  if (loading && newArrivals.length === 0 && !error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent mx-auto mb-4" />
          <p className="text-theme-heading">Loading beautiful jewellery...</p>
        </div>
      </div>
    );
  }

  // Always show the page with fallback data if API fails
  return (
    <>
      <Header />
      <Brands />
      <main className="my-[50px] sm:my-[72px]">
        <ProductListSec
          title="NEW ARRIVALS"
          data={displayNewArrivals}
          viewAllLink="/shop#new-arrivals"
        />
        <div className="max-w-frame mx-auto px-4 xl:px-0">
          <hr className="h-[1px] border-t-theme-primary-dark my-10 sm:my-16" />
        </div>
        <div className="mb-[50px] sm:mb-20">
          <ProductListSec
            title="top selling"
            data={displayTopSelling}
            viewAllLink="/shop#top-selling"
          />
        </div>
        <div className="mb-[50px] sm:mb-20">
          <DressStyle />
        </div>
        <Reviews data={reviewsData} />
      </main>
    </>
  );
}