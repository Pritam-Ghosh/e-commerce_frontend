import React from 'react'
import HeroBanner from "@/components/section/HeroBanner"
import CategorySection from "@/components/section/CategorySection"

import ProductsSection from "@/components/section/ProductsSection"
import { BookOpen, Dumbbell, Headphones, Laptop, Shirt, Smartphone, Sofa, Sparkles } from 'lucide-react';
function page() {



  const categories = [
    {
      name: "Fashion",
      slug: "fashion",
      icon: Shirt,
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      name: "Electronics",
      slug: "electronics",
      icon: Headphones,
      color: "bg-sky-50",
      iconColor: "text-sky-600",
    },
    {
      name: "Mobiles",
      slug: "mobiles",
      icon: Smartphone,
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      name: "Laptops",
      slug: "laptops",
      icon: Laptop,
      color: "bg-violet-50",
      iconColor: "text-violet-600",
    },
    {
      name: "Home & Living",
      slug: "home-furniture",
      icon: Sofa,
      color: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      name: "Beauty",
      slug: "beauty",
      icon: Sparkles,
      color: "bg-pink-50",
      iconColor: "text-pink-600",
    },
    {
      name: "Sports",
      slug: "sports",
      icon: Dumbbell,
      color: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      name: "Books",
      slug: "books",
      icon: BookOpen,
      color: "bg-yellow-50",
      iconColor: "text-yellow-600",
    },
  ];

  const popularProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      subtitle: "Bluetooth headphones",
      price: 1499,
      oldPrice: 1999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 2,
      name: "Smart Watch",
      subtitle: "Fitness tracking watch",
      price: 2499,
      oldPrice: 2999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 3,
      name: "Running Shoes",
      subtitle: "Comfortable sports shoes",
      price: 1799,
      oldPrice: 2299,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
  ];

  const trendingProducts = [
    {
      id: 4,
      name: "Backpack",
      subtitle: "Everyday travel backpack",
      price: 999,
      oldPrice: 1499,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
  ];

  return (
    <>

      <HeroBanner />

      <CategorySection categories={categories} />
      <ProductsSection
        title="Popular Products"
        id="popular-products"
        products={popularProducts}
      />

      <ProductsSection
        title="Trending Products"
        id="trending-products"
        products={trendingProducts}
      />
    </>
  )
}

export default page