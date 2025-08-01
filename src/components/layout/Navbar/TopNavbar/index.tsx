"use client";

import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { NavMenu } from "../navbar.types";
import { MenuList } from "./MenuList";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { MenuItem } from "./MenuItem";
import Image from "next/image";
import InputGroup from "@/components/ui/input-group";
import ResTopNavbar from "./ResTopNavbar";
import CartBtn from "./CartBtn";
import { useAuthContext } from "@/lib/context/AuthContext";

const data: NavMenu = [
  {
    id: 1,
    label: "Shop",
    type: "MenuList",
    children: [
      {
        id: 11,
        label: "Pendant",
        url: "/shop?category=pendant",
        description: "Elegant resin pendants in beautiful designs and colors",
      },
      {
        id: 12,
        label: "Bracelet",
        url: "/shop?category=bracelet",
        description: "Handcrafted bracelets perfect for any occasion",
      },
      {
        id: 13,
        label: "Jhumkas",
        url: "/shop?category=jhumkas",
        description: "Traditional and modern jhumka designs for all ages",
      },
      {
        id: 14,
        label: "Others",
        url: "/shop?category=others",
        description: "Unique resin jewelry pieces for every style and taste",
      },
    ],
  },
  {
    id: 2,
    type: "MenuItem",
    label: "Bestsellers",
    url: "/shop?bestsellers=true",
    children: [],
  },
  {
    id: 3,
    type: "MenuItem",
    label: "New Arrivals",
    url: "/shop?new-arrivals=true",
    children: [],
  },
  {
    id: 4,
    type: "MenuItem",
    label: "WhatsApp",
    url: "https://wa.me/918240908096",
    children: [],
  },
];

const TopNavbar = () => {
  const { isAuthenticated, user, logout, isLoading } = useAuthContext();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileSearchOpen(false); // Close mobile search after search
      setSearchQuery(""); // Clear search query
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  const toggleMobileSearch = () => {
    setMobileSearchOpen(!mobileSearchOpen);
  };

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  const closeProfileDropdown = () => {
    setProfileDropdownOpen(false);
  };

  // Handle body scroll when mobile search is open
  useEffect(() => {
    if (mobileSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileSearchOpen]);

  // Handle click outside profile dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };

    if (profileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside as EventListener);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside as EventListener);
    };
  }, [profileDropdownOpen]);
  
  return (
    <nav className="sticky top-0 z-30 bg-theme-primary/95 border-b-2 border-theme-primary-dark shadow-[0_2px_12px_0_rgba(62,39,35,0.07)] backdrop-blur-md">
      <div className="flex relative max-w-frame mx-auto items-center py-3 md:py-4 px-4 xl:px-0">
        {/* Left side - Logo and Mobile Menu */}
        <div className="flex items-center flex-shrink-0">
          <div className="block md:hidden mr-4">
            <ResTopNavbar data={data} />
          </div>
          <Link
            href="/"
            className={cn([
              integralCF.className,
              "text-2xl lg:text-[32px] mb-2 mr-3 lg:mr-6 tracking-widest drop-shadow-sm hover:text-theme-primary-darker transition-colors duration-200",
            ])}
            style={{
              background: "linear-gradient(90deg, #3E2723, #2F4F2F, #3E2723)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            NAZAAKAT
          </Link>
        </div>

        {/* Center - Navigation Menu */}
        <NavigationMenu className="hidden md:flex mr-2 lg:mr-4">
          <NavigationMenuList>
            {data.map((item) => (
              <React.Fragment key={item.id}>
                {item.type === "MenuItem" && (
                  <MenuItem label={item.label} url={item.url} />
                )}
                {item.type === "MenuList" && (
                  <MenuList data={item.children} label={item.label} />
                )}
              </React.Fragment>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Center-Right - Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-sm mx-2 lg:mx-4">
          <InputGroup className="hidden md:flex bg-theme-primary-light/80 border border-theme-primary-dark rounded-lg shadow-sm">
            <InputGroup.Text>
              <Image
                priority
                src="/icons/search.svg"
                height={20}
                width={20}
                alt="search"
                className="min-w-5 min-h-5"
              />
            </InputGroup.Text>
            <InputGroup.Input
              type="search"
              name="search"
              placeholder="Search for products..."
              className="bg-transparent placeholder:text-black/40 text-sm"
              value={searchQuery}
              onChange={handleSearchInputChange}
              onKeyPress={handleKeyPress}
            />
          </InputGroup>
        </form>

        {/* Right side - Icons */}
        <div className="flex items-center flex-shrink-0 ml-auto">
          <button 
            onClick={toggleMobileSearch}
            className="block md:hidden mr-[14px] p-1"
          >
            <Image
              priority
              src="/icons/search-black.svg"
              height={100}
              width={100}
              alt="search"
              className="max-w-[22px] max-h-[22px]"
            />
          </button>
          <CartBtn />
          {isLoading ? (
            /* Loading state - show a placeholder */
            <div className="p-1 flex items-center space-x-1">
              <div className="w-[22px] h-[22px] bg-gray-200 rounded-full animate-pulse"></div>
              <div className="hidden sm:block w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ) : isAuthenticated ? (
            <div className="relative" ref={profileDropdownRef}>
              <button 
                onClick={toggleProfileDropdown}
                className="p-1 flex items-center space-x-1 hover:opacity-80 transition-opacity"
              >
                <Image
                  priority
                  src="/icons/user.svg"
                  height={100}
                  width={100}
                  alt="user"
                  className="max-w-[22px] max-h-[22px]"
                />
                <span className="hidden sm:block text-sm text-theme-heading">
                  {user?.firstName || "User"}
                </span>
              </button>
              <div className={`absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-theme-primary-dark/20 transition-all duration-200 z-50 ${
                profileDropdownOpen 
                  ? 'opacity-100 visible transform scale-100' 
                  : 'opacity-0 invisible transform scale-95'
              }`}>
                <div className="p-3 border-b border-theme-primary-dark/10">
                  <p className="text-sm font-medium text-theme-heading">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-theme-heading/60">{user?.email}</p>
                </div>
                <div className="p-2">
                  <Link
                    href="/profile"
                    onClick={closeProfileDropdown}
                    className="block px-3 py-2 text-sm text-theme-heading hover:bg-theme-primary-light rounded-md transition-colors"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeProfileDropdown}
                    className="block px-3 py-2 text-sm text-theme-heading hover:bg-theme-primary-light rounded-md transition-colors"
                  >
                    My Wishlist
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      closeProfileDropdown();
                    }}
                    className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link href="/login" className="p-1">
              <Image
                priority
                src="/icons/user.svg"
                height={100}
                width={100}
                alt="user"
                className="max-w-[22px] max-h-[22px]"
              />
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
          <div className="bg-white">
            <div className="flex items-center p-4 border-b">
              <button
                onClick={toggleMobileSearch}
                className="mr-3 p-1"
              >
                <Image
                  priority
                  src="/icons/arrowLeft.svg"
                  height={20}
                  width={20}
                  alt="back"
                  className="max-w-[20px] max-h-[20px]"
                />
              </button>
              <form onSubmit={handleSearch} className="flex-1">
                <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2">
                  <Image
                    priority
                    src="/icons/search.svg"
                    height={20}
                    width={20}
                    alt="search"
                    className="mr-3"
                  />
                  <input
                    type="search"
                    placeholder="Search for products..."
                    className="flex-1 bg-transparent text-gray-900 placeholder-gray-500 outline-none"
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                    onKeyPress={handleKeyPress}
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="ml-2 p-1"
                    >
                      <Image
                        priority
                        src="/icons/times.svg"
                        height={16}
                        width={16}
                        alt="clear"
                        className="max-w-[16px] max-h-[16px]"
                      />
                    </button>
                  )}
                </div>
              </form>
            </div>
            
            {/* Search suggestions or recent searches could go here */}
            {searchQuery && (
              <div className="p-4">
                <button
                  onClick={handleSearch}
                  className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center"
                >
                  <Image
                    priority
                    src="/icons/search.svg"
                    height={16}
                    width={16}
                    alt="search"
                    className="mr-3"
                  />
                  <span className="text-gray-700">Search for &ldquo;{searchQuery}&rdquo;</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default TopNavbar;
