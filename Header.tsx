'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import SearchBar from './SearchBar';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Native<span className="text-orange-600">Brothers</span>
            </h1>
          </Link>

          {/* Search Bar - Hidden on Mobile */}
          <div className="hidden md:flex flex-1 mx-8">
            <SearchBar />
          </div>

          {/* Cart & Account */}
          <div className="flex items-center gap-6">
            <Link
              href="/account"
              className="text-gray-700 hover:text-orange-600 transition"
            >
              Account
            </Link>
            <Link
              href="/cart"
              className="relative text-gray-700 hover: text-orange-600 transition"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="hidden md:flex border-t border-gray-200 py-3">
          <div className="flex gap-8">
            <Link
              href="/shop? category=all"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              Shop All
            </Link>
            <Link
              href="/shop?category=tops"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              Tops
            </Link>
            <Link
              href="/shop? category=bottoms"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              Bottoms
            </Link>
            <Link
              href="/shop?category=outerwear"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              Outerwear
            </Link>
            <Link
              href="/shop?category=accessories"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              Accessories
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-orange-600 font-medium transition"
            >
              About
            </Link>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-3">
            <Link
              href="/shop?category=all"
              className="block text-gray-700 hover:text-orange-600 font-medium"
            >
              Shop All
            </Link>
            <Link
              href="/shop?category=tops"
              className="block text-gray-700 hover:text-orange-600 font-medium"
            >
              Tops
            </Link>
            <Link
              href="/shop?category=bottoms"
              className="block text-gray-700 hover:text-orange-600 font-medium"
            >
              Bottoms
            </Link>
            <Link
              href="/shop?category=outerwear"
              className="block text-gray-700 hover:text-orange-600 font-medium"
            >
              Outerwear
            </Link>
            <Link
              href="/shop?category=accessories"
              className="block text-gray-700 hover: text-orange-600 font-medium"
            >
              Accessories
            </Link>
            <Link
              href="/about"
              className="block text-gray-700 hover:text-orange-600 font-medium"
            >
              About
            </Link>
            <div className="pt-3 border-t border-gray-200">
              <SearchBar />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}