"use client";
import Link from "next/link";
import { useState } from "react";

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
          <Link href="/" className="text-sm text-slate-700 hover:text-slate-900">Shop</Link>
          <Link href="/shipping" className="text-sm text-slate-700 hover:text-slate-900">Shipping</Link>
          <Link href="/dashboard" className="text-sm text-slate-700 hover:text-slate-900">My Account</Link>
          <Link href="/cart" className="text-sm text-slate-700 hover:text-slate-900">Cart</Link>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/signin" className="text-sm text-slate-700 hover:text-slate-900">Sign in</Link>
          <Link href="/signup" className="btn bg-blue-600 text-white hover:bg-blue-700 text-sm">Sign up</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(v => !v)}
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
            <Link href="/" className="block text-slate-700">Shop</Link>
            <Link href="/shipping" className="block text-slate-700">Shipping</Link>
            <Link href="/dashboard" className="block text-slate-700">My Account</Link>
            <Link href="/cart" className="block text-slate-700">Cart</Link>
            <div className="pt-2 flex gap-3">
              <Link href="/signin" className="btn btn-ghost text-sm">Sign in</Link>
              <Link href="/signup" className="btn bg-blue-600 text-white hover:bg-blue-700 text-sm">Sign up</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
