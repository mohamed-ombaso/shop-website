"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaSearch, FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

const categories = [
  { id: 1, name: "Electronics", image: "/images/categories/electronics.jpg" },
  { id: 2, name: "Fashion", image: "/images/categories/fashion.jpg" },
  { id: 3, name: "Home & Living", image: "/images/categories/home.jpg" },
  { id: 4, name: "Sports", image: "/images/categories/sports.jpg" },
];

const products = [
  { id: 1, name: "Wireless Headphones", price: 49.99, image: "/images/headphones.jpg" },
  { id: 2, name: "Smart Watch", price: 99.99, image: "/images/watch.jpg" },
  { id: 3, name: "Laptop Bag", price: 29.99, image: "/images/bag.jpg" },
  { id: 4, name: "Bluetooth Speaker", price: 39.99, image: "/images/speaker.jpg" },
  { id: 5, name: "Gaming Mouse", price: 24.99, image: "/images/mouse.jpg" },
  { id: 6, name: "4K Monitor", price: 299.99, image: "/images/monitor.jpg" },
];

export default function ShopHomePage() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Navbar />

      <main className="p-8">
        {/* Hero Section with Search */}
        <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 mb-12 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Discover Amazing Products</h1>
          <p className="text-lg mb-6">
            Shop the best deals across all categories with worldwide delivery.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto flex bg-white rounded-full shadow overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-4 py-3 outline-none text-gray-700"
            />
            <button className="bg-blue-600 text-white px-6 flex items-center justify-center hover:bg-blue-700 transition">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Categories Section */}
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="group relative rounded-xl overflow-hidden shadow hover:shadow-lg transition"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Products */}
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="relative border rounded-xl shadow hover:shadow-lg transition p-4"
            >
              {/* Favorite Icon */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 text-red-500 text-xl hover:scale-110 transition"
              >
                {favorites.includes(product.id) ? <FaHeart /> : <FaRegHeart />}
              </button>

              {/* Product Image - clickable */}
              <Link href={`/shop/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-md mb-4 cursor-pointer hover:opacity-90"
                />
              </Link>

              {/* Product Info */}
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600 mb-3">${product.price.toFixed(2)}</p>

              {/* Add to Cart Button */}
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                <FaShoppingCart /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
