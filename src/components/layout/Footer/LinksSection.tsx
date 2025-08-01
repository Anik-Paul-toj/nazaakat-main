import React from "react";
import { FooterLinks } from "./footer.types";
import Link from "next/link";
import { cn } from "@/lib/utils";

const footerLinksData: FooterLinks[] = [
  {
    id: 2,
    title: "help",
    children: [
      {
        id: 21,
        label: "customer support",
        url: "/customer-support",
      },
      {
        id: 22,
        label: "delivery details",
        url: "/delivery-details",
      },
      {
        id: 23,
        label: "terms & conditions",
        url: "/terms-conditions",
      },
      {
        id: 24,
        label: "privacy policy",
        url: "/privacy-policy",
      },
    ],
  },
  {
    id: 3,
    title: "faq",
    children: [
      {
        id: 31,
        label: "account",
        url: "/login",
      },
      {
        id: 32,
        label: "manage deliveries",
        url: "/manage-deliveries",
      },
      {
        id: 33,
        label: "orders",
        url: "/orders",
      },
      {
        id: 34,
        label: "payments",
        url: "/payments",
      },
    ],
  },

];

const LinksSection = () => {
  return (
    <>
      {footerLinksData.map((item) => (
        <section className="flex flex-col mt-5" key={item.id}>
          <h3 className="font-medium text-sm md:text-base uppercase tracking-widest mb-6">
            {item.title}
          </h3>
          {item.children.map((link) => (
            <Link
              href={link.url}
              key={link.id}
              className={cn([
                link.id !== 41 && link.id !== 43 && "capitalize",
                "text-black/60 text-sm md:text-base mb-4 w-fit",
              ])}
            >
              {link.label}
            </Link>
          ))}
        </section>
      ))}
    </>
  );
};

export default LinksSection;
