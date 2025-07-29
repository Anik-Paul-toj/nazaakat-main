import * as React from "react";
import Link from "next/link";
import {
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

type MenuItemProps = {
  label: string;
  url?: string;
};

export function MenuItem({ label, url }: MenuItemProps) {
  const isExternalLink = url?.startsWith('http');
  
  return (
    <NavigationMenuItem>
      <Link 
        href={url ?? "/"} 
        legacyBehavior 
        passHref
        target={isExternalLink ? "_blank" : undefined}
        rel={isExternalLink ? "noopener noreferrer" : undefined}
      >
        <NavigationMenuLink
          className={cn([navigationMenuTriggerStyle(), "font-normal px-3 text-theme-heading"])}
        >
          {label}
        </NavigationMenuLink>
      </Link>
    </NavigationMenuItem>
  );
}
