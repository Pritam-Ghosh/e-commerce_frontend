
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Tag,
} from "lucide-react";

const initialCart = [
  {
    id: "101",
    name: "Samsung Galaxy S25",
    subtitle: "12GB RAM | 256GB Storage",
    price: 74999,
    oldPrice: 84999,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    quantity: 1,
    inStock: true,
  },
  {
    id: "102",
    name: "Sony Wireless Headphones",
    subtitle: "Premium Noise Cancellation",
    price: 4999,
    oldPrice: 6999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    quantity: 2,
    inStock: true,
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCart);

  const updateQuantity = (id, change) => {
    setCartItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change),
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const originalTotal = cartItems.reduce(
    (total, item) => total + item.oldPrice * item.quantity,
    0
  );

  const discount = originalTotal - subtotal;
  const deliveryCharge = subtotal >= 500 ? 0 : 49;
  const grandTotal = subtotal + deliveryCharge;

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Review your products before checkout
            </p>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Continue Shopping
            <ArrowRight size={17} />
          </Link>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="flex min-h-[450px] flex-col items-center justify-center rounded-2xl border bg-white p-8 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <ShoppingBag size={38} className="text-blue-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link
              href="/"
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">

            {/* Cart Products */}
            <section className="overflow-hidden rounded-2xl border bg-white">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="font-semibold text-gray-900">
                  Cart Items ({cartItems.length})
                </h2>

                <span className="text-sm text-gray-500">
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}{" "}
                  pieces
                </span>
              </div>

              <div className="divide-y">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row"
                  >
                    {/* Product Image */}
                    <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-36">
                      <img
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="144px"
                        className="object-contain p-2"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div>
                        <Link
                          href={`/products/${item.id}`}
                          className="font-semibold text-gray-900 hover:text-blue-600"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-1 text-sm text-gray-500">
                          {item.subtitle}
                        </p>

                        <p className="mt-2 text-sm font-medium text-green-600">
                          In Stock
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-3 rounded-lg border px-3 py-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={item.quantity === 1}
                            className="text-gray-600 disabled:opacity-30"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="min-w-5 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-gray-600"
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end sm:justify-start">
                      <span className="text-lg font-bold text-gray-900">
                        {formatPrice(item.price * item.quantity)}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(item.oldPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t bg-gray-50 p-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <ShieldCheck size={18} className="text-green-600" />
                  Your shopping information is protected.
                </div>
              </div>
            </section>

            {/* Order Summary */}
            <aside className="rounded-2xl border bg-white p-5 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charges</span>
                  <span className={deliveryCharge === 0 ? "text-green-600" : ""}>
                    {deliveryCharge === 0
                      ? "FREE"
                      : formatPrice(deliveryCharge)}
                  </span>
                </div>

                <div className="flex justify-between text-green-600">
                  <span>Product Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              </div>

              <div className="my-5 border-t border-dashed" />

              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total Amount</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>

              <p className="mt-3 text-xs text-green-600">
                You save {formatPrice(discount)} on this order.
              </p>

              <button
                type="button"
                onClick={() => alert("Checkout will be implemented later!")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <div className="mt-5 space-y-3 border-t pt-5 text-xs text-gray-500">
                <p className="flex items-center gap-2">
                  <Truck size={17} />
                  Free delivery on eligible orders
                </p>

                <p className="flex items-center gap-2">
                  <Tag size={17} />
                  Secure and easy shopping
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
