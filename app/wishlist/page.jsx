
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const initialWishlist = [
  {
    id: "101",
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    price: 74999,
    oldPrice: 84999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    inStock: true,
  },
  {
    id: "102",
    name: "Sony Wireless Headphones",
    brand: "Sony",
    price: 4999,
    oldPrice: 6999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    inStock: true,
  },
  {
    id: "103",
    name: "Apple Smart Watch",
    brand: "Apple",
    price: 29999,
    oldPrice: 34999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    inStock: false,
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Heart className="h-6 w-6 fill-red-500 text-red-500" />
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                My Wishlist
              </h1>
            </div>

            <p className="text-sm text-gray-500">
              {wishlist.length} {wishlist.length === 1 ? "product" : "products"} saved
            </p>
          </div>
        </div>

        {/* Wishlist Products */}
        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((product) => (
              <Card key={product.id} className="overflow-hidden bg-white">
                <CardContent className="p-0">

                  {/* Product Image */}
                  <div className="relative flex h-56 items-center justify-center bg-gray-100 p-5">
                    <Link href={`/products/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="h-44 w-full object-contain"
                      />
                    </Link>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm transition hover:bg-red-50"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>

                    {!product.inStock && (
                      <span className="absolute bottom-3 left-3 rounded bg-gray-900 px-3 py-1 text-xs text-white">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="space-y-3 p-4">
                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        {product.brand}
                      </p>

                      <Link
                        href={`/products/${product.id}`}
                        className="mt-1 block font-semibold text-gray-900 hover:text-primary"
                      >
                        {product.name}
                      </Link>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <Button
                      className="w-full"
                      disabled={!product.inStock}
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty Wishlist */
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed bg-white px-4 text-center">
            <div className="mb-4 rounded-full bg-red-50 p-5">
              <Heart className="h-10 w-10 text-red-400" />
            </div>

            <h2 className="text-xl font-semibold text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Save products you love and find them here whenever you need them.
            </p>

   
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>

          </div>
        )}
      </div>
    </main>
  );
}
