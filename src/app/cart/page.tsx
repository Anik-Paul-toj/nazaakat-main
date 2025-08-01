"use client";

import BreadcrumbCart from "@/components/cart-page/BreadcrumbCart";
import WishlistCard from "@/components/cart-page/WishlistCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import React, { useEffect } from "react";
import Link from "next/link";
import { useAuthContext } from "@/lib/context/AuthContext";
import { useWishlist } from "@/lib/hooks/useWishlist";
import SpinnerbLoader from "@/components/ui/SpinnerbLoader";

export default function CartPage() {
  const { isAuthenticated, user } = useAuthContext();
  const { wishlistItems, isLoading, error, fetchWishlist } = useWishlist();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      // You might want to redirect to login page
      // router.push('/login');
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <main className="pb-20">
        <div className="max-w-frame mx-auto px-4 xl:px-0">
          <div className="flex items-center flex-col text-gray-600 mt-32">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-6xl text-gray-300 mb-4"
            >
              <path
                d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 7C13.1 7 14 7.9 14 9S13.1 11 12 11 10 10.1 10 9 10.9 7 12 7ZM18 9C18 13.25 15.39 17 12 17.5C8.61 17 6 13.25 6 9L12 2L18 9Z"
                fill="currentColor"
              />
            </svg>
            <span className="block mb-4 text-lg font-medium">Please login to view your wishlist</span>
            <div className="flex gap-4">
              <Button className="rounded-full" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="outline" className="rounded-full" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="pb-20">
        <div className="max-w-frame mx-auto px-4 xl:px-0">
          <div className="flex items-center justify-center mt-32">
            <SpinnerbLoader className="w-12 h-12 border-4 border-theme-primary-dark border-t-transparent" />
            <span className="ml-4 text-theme-heading">Loading your wishlist...</span>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="pb-20">
        <div className="max-w-frame mx-auto px-4 xl:px-0">
          <div className="flex items-center flex-col text-red-600 mt-32">
            <span className="block mb-4 text-lg font-medium">Error loading wishlist</span>
            <span className="block mb-4 text-sm">{error}</span>
            <Button onClick={fetchWishlist} className="rounded-full">
              Try Again
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pb-20">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {wishlistItems && wishlistItems.length > 0 ? (
          <>
            <BreadcrumbCart />
            <h2
              className={cn([
                integralCF.className,
                "font-bold text-[32px] md:text-[40px] text-black uppercase mb-5 md:mb-6",
              ])}
            >
              your wishlist
            </h2>
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm md:text-base text-black/60">
                {wishlistItems?.length || 0} {(wishlistItems?.length || 0) === 1 ? 'item' : 'items'} in your wishlist
              </span>
            </div>
            <div className="w-full p-3.5 md:px-6 flex-col space-y-4 md:space-y-6 rounded-[20px] border border-black/10">
              {wishlistItems?.map((product, idx, arr) => (
                <React.Fragment key={product._id}>
                  <WishlistCard data={product} />
                  {arr.length - 1 !== idx && (
                    <hr className="border-t-black/10" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center flex-col text-gray-300 mt-32">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-6xl text-gray-300 mb-4"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="currentColor"
              />
            </svg>
            <span className="block mb-4">Your wishlist is empty.</span>
            <Button className="rounded-full w-24" asChild>
              <Link href="/shop">Shop</Link>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
