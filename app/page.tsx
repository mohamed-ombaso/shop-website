"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  { id: 1, name: "Wireless Headphones", price: 49.99, image: "/images/headphones.jpg" },
  { id: 2, name: "Smart Watch", price: 99.99, image: "/images/watch.jpg" },
  { id: 3, name: "Laptop Bag", price: 29.99, image: "/images/bag.jpg" },
  { id: 4, name: "Bluetooth Speaker", price: 39.99, image: "/images/speaker.jpg" },
];

export default function ShopHomePage() {
  return (
    <>
      <Navbar />

      <main className="p-8">
        {/* Hero Banner */}
        <div className="relative bg-gray-100 rounded-2xl p-12 mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Our Shop</h1>
          <p className="text-lg text-gray-600 mb-6">
            Discover the best products and enjoy worldwide shipping services.
          </p>
          <Link
            href="/shop"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700"
          >
            Start Shopping
          </Link>
        </div>

        {/* Featured Products */}
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border rounded-xl shadow p-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">${product.price.toFixed(2)}</p>
              <Link
                href={`/shop/product/${product.id}`}
                className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-md"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
