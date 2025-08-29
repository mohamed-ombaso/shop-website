"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Heart } from "lucide-react"; // added Heart icon

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-blue-600" />
          <span className="text-lg font-bold">ShipWorld</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm text-slate-700 hover:text-slate-900">
            Shop
          </Link>
          <Link href="/shipping" className="text-sm text-slate-700 hover:text-slate-900">
            Shipping
          </Link>
          <Link href="/dashboard" className="text-sm text-slate-700 hover:text-slate-900">
            My Account
          </Link>
        </nav>

        {/* Right Side: Favorites + Cart + Auth Button */}
        <div className="hidden items-center gap-5 md:flex">
          {/* Favorites Icon */}
          <Link href="/favorites" className="relative">
            <Heart className="w-6 h-6 text-slate-700 hover:text-red-500" />
          </Link>

          {/* Cart Icon */}
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-6 h-6 text-slate-700 hover:text-blue-600" />
            {/* Optional cart badge */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              2
            </span>
          </Link>

          {/* Single Auth Button */}
          <Link
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm transition"
          >
            Sign in / Sign up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container py-4 space-y-3">
            <Link href="/" className="block text-slate-700">
              Shop
            </Link>
            <Link href="/shipping" className="block text-slate-700">
              Shipping
            </Link>
            <Link href="/dashboard" className="block text-slate-700">
              My Account
            </Link>

            {/* Favorites + Cart + Auth in Mobile */}
            <div className="flex items-center justify-between pt-3 gap-5">
              {/* Favorites */}
              <Link href="/favorites" className="relative">
                <Heart className="w-6 h-6 text-slate-700 hover:text-red-500" />
              </Link>

              {/* Cart */}
              <Link href="/cart" className="relative">
                <ShoppingCart className="w-6 h-6 text-slate-700 hover:text-blue-600" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  2
                </span>
              </Link>

              {/* Auth */}
              <Link
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm transition"
              >
                Sign in / Sign up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
