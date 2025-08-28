"use client";
import Link from "next/link";

export default function ShippingMiniNav() {
  return (
    <div className="sticky top-16 z-40 bg-white border-b border-slate-100 shadow-sm">
      <div className="container flex gap-6 h-12 items-center justify-center">
        <a href="#features" className="text-sm text-slate-700 hover:text-blue-600">
          Features
        </a>
        <a href="#how" className="text-sm text-slate-700 hover:text-blue-600">
          How it works
        </a>
        <a href="#pricing" className="text-sm text-slate-700 hover:text-blue-600">
          Pricing
        </a>
        <a href="#faq" className="text-sm text-slate-700 hover:text-blue-600">
          FAQ
        </a>
      </div>
    </div>
  );
}
