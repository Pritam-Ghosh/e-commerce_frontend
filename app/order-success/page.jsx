
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CheckCircle2,
  Package,
  ShoppingBag,
  MapPin,
  CreditCard,
  Loader2,
} from "lucide-react";
import { api } from "@/lib/api";

function OrderSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setError("Order ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await api.get(
          `/payment/orders/${orderId}`
        );

        if (response.data.status === "success") {
          setOrder(response.data.order);
        } else {
          setError("Unable to fetch order details.");
        }
      } catch (err) {
        console.error("Order fetch error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load your order."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="animate-spin" />
          <p>Loading your order...</p>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <h1 className="text-2xl font-bold">
          Unable to load order
        </h1>

        <p className="text-center text-gray-500">
          {error || "Order details are unavailable."}
        </p>

        <button
          onClick={() => router.push("/shop")}
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  const paymentStatus = order.payment?.status;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Payment Status */}
        <div className="mb-8 rounded-xl bg-white p-8 text-center shadow-sm">

          {paymentStatus === "paid" ? (
            <CheckCircle2
              size={72}
              className="mx-auto mb-5 text-green-500"
            />
          ) : (
            <Package
              size={72}
              className="mx-auto mb-5 text-amber-500"
            />
          )}

          <h1 className="mb-3 text-3xl font-bold">
            {paymentStatus === "paid"
              ? "Payment Successful!"
              : "Order Status"}
          </h1>

          <p className="text-gray-600">
            {paymentStatus === "paid"
              ? "Thank you for shopping with ShopSphere. Your payment has been verified."
              : `Your payment status is ${paymentStatus || "unknown"}.`}
          </p>

          <div className="mt-6 rounded-lg bg-gray-50 p-4">
            <p className="mb-1 text-sm text-gray-500">
              Order ID
            </p>

            <p className="break-all font-semibold">
              {order._id}
            </p>
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-xl font-semibold">
            <ShoppingBag
              className="mr-2 inline"
              size={20}
            />
            Order Items
          </h2>

          <div className="space-y-5">
            {order.items.map((item, index) => (
              <div
                key={`${item.product}-${index}`}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">

                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                  )}

                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>

                <p className="whitespace-nowrap font-semibold">
                  ₹
                  {(
                    (item.price * item.quantity) / 100
                  ).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 border-t pt-4">

            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>
                ₹{(order.subtotal / 100).toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Shipping</span>
              <span>
                ₹{(order.shippingFee / 100).toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between border-t pt-4 text-lg font-bold">
              <span>Total</span>
              <span>
                ₹{(order.totalAmount / 100).toFixed(2)}
              </span>
            </div>

          </div>
        </div>

        {/* Shipping Address */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold">
            <MapPin
              className="mr-2 inline"
              size={20}
            />
            Shipping Address
          </h2>

          <div className="space-y-1 text-sm text-gray-600">
            <p className="font-semibold text-black">
              {order.shippingAddress.fullName}
            </p>

            <p>{order.shippingAddress.phone}</p>
            <p>{order.shippingAddress.address}</p>

            <p>
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.state} -{" "}
              {order.shippingAddress.pincode}
            </p>
          </div>
        </div>

        {/* Payment Details */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold">
            <CreditCard
              className="mr-2 inline"
              size={20}
            />
            Payment Details
          </h2>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between gap-3">
              <span className="text-gray-500">
                Payment Status
              </span>

              <span className="font-semibold capitalize">
                {paymentStatus}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-500">
                Payment ID
              </span>

              <span className="break-all text-right font-medium">
                {order.payment?.razorpayPaymentId || "Pending"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">
                Order Status
              </span>

              <span className="font-semibold capitalize">
                {order.orderStatus}
              </span>
            </div>

          </div>
        </div>

        {/* Continue Shopping */}
        <button
          onClick={() => router.push("/shop")}
          className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
        >
          Continue Shopping
        </button>

      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading order...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
