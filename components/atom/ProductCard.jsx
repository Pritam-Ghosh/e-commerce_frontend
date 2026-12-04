
"use client";

import React, { useState } from "react";
import {
  Plus,
  Minus,
  ShoppingCart,
  Check,
} from "lucide-react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/slice/CartSlice";

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const dispatch = useDispatch();

  const productId = product._id || product.id;
  const availableStock = product.stock ?? Infinity;

  const increaseQuantity = () => {
    if (quantity < availableStock) {
      setQuantity((previous) => previous + 1);
      setAdded(false);
    }
  };

  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
    setAdded(false);
  };

  // Add product to cart
  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      setIsAdding(true);

      await dispatch(
        addToCart({
          productId,
          quantity,
        })
      ).unwrap();

      setAdded(true);
    } catch (err) {
      alert(err || "Failed to add product to cart");
    } finally {
      setIsAdding(false);
    }
  };

  const productImage =
    product.image || product.images?.[0]?.url;

  return (
    <Link
      href={`/products/${productId}`}
      className="block"
    >
      <div className="w-[300px] min-w-0 max-w-none overflow-hidden rounded-xl border bg-white p-3 shadow-sm">

        {/* Product Image */}
        <div className="mb-3 flex h-[220px] items-center justify-center overflow-hidden rounded-lg bg-gray-100">
          {productImage ? (
            <figure className="abc h-full w-full">
              <img
                src={productImage}
                alt={product.name || "Product"}
                className="block h-full w-full object-contain"
              />
            </figure>
          ) : (
            <span className="text-sm text-gray-400">
              No image available
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900">
          {product.name}
        </h3>

        {/* Product Subtitle */}
        {product.subtitle && (
          <p className="mt-1 text-sm text-gray-500">
            {product.subtitle}
          </p>
        )}

        {/* Product Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price}
          </span>

          {product.oldPrice != null && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          )}
        </div>

        {/* Quantity Selector */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">
            Quantity
          </span>

          <div className="flex items-center gap-3 rounded-lg border px-2 py-1">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                decreaseQuantity();
              }}
              disabled={quantity === 1 || isAdding}
              aria-label="Decrease quantity"
              className="text-gray-600 disabled:opacity-30"
            >
              <Minus size={16} />
            </button>

            <span className="min-w-8 text-center text-sm font-semibold">
              {quantity} {quantity === 1 ? "pc" : "pcs"}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                increaseQuantity();
              }}
              disabled={quantity >= availableStock || isAdding}
              aria-label="Increase quantity"
              className="text-gray-600 disabled:opacity-30"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isAdding || availableStock < 1}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAdding ? (
            "Adding..."
          ) : availableStock < 1 ? (
            "Out of Stock"
          ) : added ? (
            <>
              <Check size={18} />
              Added
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              Add to Cart
            </>
          )}
        </button>

      </div>
    </Link>
  );
}

export default ProductCard;
