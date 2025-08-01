import Link from "next/link";
import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

type Category = {
  title: string;
  slug: string;
};

const categoriesData: Category[] = [
  {
    title: "Pendant",
    slug: "/shop?category=pendant",
  },
  {
    title: "Bracelets",
    slug: "/shop?category=bracelets",
  },
  {
    title: "Jhumkas",
    slug: "/shop?category=jhumkas",
  },
  {
    title: "Others",
    slug: "/shop?category=others",
  },
];

const CategoriesSection = () => {
  return (
    <div className="flex flex-col space-y-0.5 text-black/60">
      {categoriesData.map((category, idx) => (
        <Link
          key={idx}
          href={category.slug}
          className="flex items-center justify-between py-2"
        >
          {category.title} <MdKeyboardArrowRight />
        </Link>
      ))}
    </div>
  );
};

export default CategoriesSection;
