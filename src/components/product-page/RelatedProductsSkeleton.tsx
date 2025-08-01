import React from "react";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";

const RelatedProductsSkeleton = () => {
  return (
    <section className="max-w-frame mx-auto text-center">
      <h2
        className={cn([
          integralCF.className,
          "text-[32px] md:text-5xl mb-8 md:mb-14 capitalize",
        ])}
        style={{
          background: "linear-gradient(90deg, #3E2723, #2F4F2F, #3E2723)",
          backgroundSize: "200% 100%",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        You might also like
      </h2>
      <div className="w-full mb-6 md:mb-9">
        <div className="mx-4 xl:mx-0 flex space-x-4 sm:space-x-5">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="w-full max-w-[198px] sm:max-w-[295px] pl-0"
            >
              <div className="bg-theme-primary-light rounded-[13px] sm:rounded-[20px] w-full aspect-square mb-4 animate-pulse" />
              <div className="space-y-2">
                <div className="h-6 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto animate-pulse" />
                <div className="h-5 bg-gray-200 rounded w-1/2 mx-auto animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProductsSkeleton;
