import React from "react";

const Brands = () => {
  const text = "NAZAAKAT - Where Art Meets Elegance";
  
  return (
    <div className="bg-theme-primary-dark overflow-hidden bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/images/WhatsApp Image 2025-07-29 at 23.45.15_caca786f.jpg')"}}>
      <div className="max-w-frame mx-auto py-5 md:py-0 sm:px-4 xl:px-0">
        <div className="relative flex items-center">
          <div className="flex animate-slide-right-to-left whitespace-nowrap">
            <span className="text-2xl md:text-3xl lg:text-4xl font-integralCF font-black text-theme-heading my-5 md:my-11 mr-16">
              {text}
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-integralCF font-black text-theme-heading my-5 md:my-11 mr-16">
              {text}
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-integralCF font-black text-theme-heading my-5 md:my-11 mr-16">
              {text}
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-integralCF font-black text-theme-heading my-5 md:my-11 mr-16">
              {text}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;
