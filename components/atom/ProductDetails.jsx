
"use client";

import React, { useState } from "react";
import {
  ShoppingCart,
  Zap,
  Star,
  Minus,
  Plus,
  Heart,
  ShieldCheck,
  Truck,
} from "lucide-react";

function ProductDetails({ product }) {
  const images =
    product.images?.length > 0
      ? product.images
      : [product.image].filter(Boolean);

  const [selectedImage, setSelectedImage] = useState(
    images[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  const handleAddToCart = () => {
    console.log("Add to cart:", {
      productId: product.id || product._id,
      quantity,
    });
  };

  const handleBuyNow = () => {
    console.log("Buy now:", {
      productId: product.id || product._id,
      quantity,
    });
  };

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8">

      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-500">
        Home <span className="mx-2">›</span>
        {product.category} <span className="mx-2">›</span>
        <span className="font-medium text-gray-900">
          {product.name}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_300px]">

        {/* Product Images */}
        <div className="flex flex-col gap-4 sm:flex-row">

          {/* Thumbnails */}
          <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 p-1 ${
                  selectedImage === image
                    ? "border-blue-600"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="order-1 flex min-h-[350px] flex-1 items-center justify-center rounded-xl border bg-white p-5 sm:order-2 lg:min-h-[520px]">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-[480px] w-full object-contain"
              />
            ) : (
              <p className="text-gray-400">No image available</p>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div className="space-y-5">

          {/* Brand */}
          <p className="text-sm font-semibold text-blue-600">
            {product.brand || "ShopSphere"}
          </p>

          {/* Name */}
          <h1 className="text-2xl font-semibold leading-snug text-gray-900 sm:text-3xl">
            {product.name}
          </h1>

          {product.subtitle && (
            <p className="text-sm text-gray-600">
              {product.subtitle}
            </p>
          )}

          {/* Rating */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 rounded-md bg-green-700 px-2 py-1 text-sm font-semibold text-white">
              {product.rating || "4.1"}
              <Star size={13} fill="currentColor" />
            </span>

            <span className="text-sm text-blue-600">
              {product.reviews || "3,028"} Ratings & Reviews
            </span>
          </div>

          <hr />

          {/* Price */}
          <div className="space-y-2">
            {discount > 0 && (
              <p className="text-lg font-medium text-green-600">
                {discount}% off
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </span>

              {product.oldPrice != null && (
                <span className="text-lg text-gray-400 line-through">
                  ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Inclusive of all taxes
            </p>
          </div>

          <hr />

          {/* Offers */}
          <div>
            <h3 className="mb-3 font-semibold">Available Offers</h3>

            <div className="space-y-3 text-sm text-gray-700">
              <p>✓ Special discount on selected products</p>
              <p>✓ Secure online payment</p>
              <p>✓ Easy returns on eligible products</p>
            </div>
          </div>

          <hr />

          {/* Quantity */}
          <div className="flex items-center justify-between sm:justify-start sm:gap-6">
            <span className="font-medium">Quantity</span>

            <div className="flex items-center gap-4 rounded-lg border px-3 py-2">
              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) => Math.max(1, previous - 1))
                }
                disabled={quantity === 1}
                className="text-gray-600 disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <Minus size={17} />
              </button>

              <span className="min-w-6 text-center font-semibold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((previous) => previous + 1)}
                className="text-gray-600"
                aria-label="Increase quantity"
              >
                <Plus size={17} />
              </button>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="mb-2 font-semibold">Product Description</h3>
              <p className="text-sm leading-6 text-gray-600">
                {product.description}
              </p>
            </div>
          )}
        </div>

        {/* Purchase Panel */}
        <aside className="h-fit rounded-xl border p-5 shadow-sm">
          <p className="mb-4 text-2xl font-bold text-gray-900">
            ₹{(Number(product.price) * quantity).toLocaleString("en-IN")}
          </p>

          <p className="mb-4 text-sm text-green-700">
            {product.inStock === false ? "Currently unavailable" : "In Stock"}
          </p>

          <div className="mb-5 space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <Truck size={18} />
              Delivery available
            </p>

            <p className="flex items-center gap-2">
              <ShieldCheck size={18} />
              Secure shopping
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.inStock === false}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-4 py-3 font-semibold text-gray-900 transition hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.inStock === false}
            className="mt-3 w-full rounded-full bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Buy Now
          </button>

          <button
            type="button"
            onClick={() => setIsWishlisted((previous) => !previous)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-sm font-medium"
          >
            <Heart
              size={18}
              className={isWishlisted ? "fill-red-500 text-red-500" : ""}
            />
            {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
          </button>
        </aside>
      </div>
    </div>
  );
}

export default ProductDetails;
