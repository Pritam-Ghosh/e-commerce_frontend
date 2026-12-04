
"use client";

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useRazorpay } from "react-razorpay";
import { api, ENDPOINT } from "@/lib/api";

function CheckoutPage() {
  const router = useRouter();

  // Redux cart
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Razorpay
  const {
    error: razorpayError,
    isLoading,
    Razorpay,
  } = useRazorpay();

  // Local states
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  // Shipping address
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Calculate subtotal for display (rupees)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Shipping fee
  const shippingFee = 0;

  const total = subtotal + shippingFee;

  // Handle address changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create Razorpay order and open Checkout
  const handlePayment = async () => {
    if (cartItems.length === 0) {
      setPaymentError("Your cart is empty.");
      return;
    }

    if (!Razorpay) {
      setPaymentError("Payment gateway is not ready. Please try again.");
      return;
    }

    try {
      setIsProcessing(true);
      setPaymentError("");

      // Step 1: Create order through backend
      const response = await api.post(
        ENDPOINT.createPaymentOrder,
        {
          shippingAddress: address,
        }
      );

      if (response.data.status !== "success") {
        throw new Error("Unable to create payment order.");
      }

      const order = response.data.order;
      const orderId = response.data.orderId;

      // Step 2: Configure Razorpay Checkout
      const options = {
        key:
          response.data.key ||
          process.env.NEXT_PUBLIC_RAZORPAY_PUBLIC_KEY,

        amount: order.amount,
        currency: order.currency,
        name: "ShopSphere",
        description: "Your ShopSphere Order",
        order_id: order.id,

        prefill: {
          name: address.fullName,
          contact: address.phone,
        },

        notes: {
          orderId: orderId,
        },

        theme: {
          color: "#000000",
        },

        // Step 3: Verify payment through backend
        handler: async (paymentResponse) => {
          try {
            setIsProcessing(true);

            const verificationResponse = await api.post(
              ENDPOINT.verifyPayment,
              {
                orderId: orderId,
                razorpay_order_id:
                  paymentResponse.razorpay_order_id,
                razorpay_payment_id:
                  paymentResponse.razorpay_payment_id,
                razorpay_signature:
                  paymentResponse.razorpay_signature,
              }
            );

            if (
              verificationResponse.data.status === "success"
            ) {
              router.replace(
                `/order-success?orderId=${verificationResponse.data.orderId}`
              );
            } else {
              setPaymentError(
                "Payment verification could not be completed."
              );
            }
          } catch (err) {
            console.error(
              "Payment verification error:",
              err
            );

            setPaymentError(
              err.response?.data?.message ||
                "Payment verification failed. Please contact support before retrying."
            );
          } finally {
            setIsProcessing(false);
          }
        },

        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
        },
      };

      // Step 4: Open Razorpay popup
      const razorpayInstance = new Razorpay(options);

      razorpayInstance.on("payment.failed", (response) => {
        console.error(
          "Razorpay payment failed:",
          response.error
        );

        setPaymentError(
          response.error?.description ||
            "Payment failed. Please try again."
        );

        setIsProcessing(false);
      });

      razorpayInstance.open();

    } catch (err) {
      console.error("Checkout error:", err);

      setPaymentError(
        err.response?.data?.message ||
          err.message ||
          "Unable to initiate payment. Please try again."
      );

      setIsProcessing(false);
    }
  };

  // Handle checkout form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    await handlePayment();
  };

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4">
        <h1 className="text-2xl font-bold">
          Your cart is empty
        </h1>

        <p className="text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <button
          onClick={() => router.push("/shop")}
          className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-bold">
          Checkout
        </h1>

        <div className="grid gap-8 md:grid-cols-3">

          {/* Shipping Address */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl bg-white p-6 shadow-sm md:col-span-2"
          >
            <h2 className="text-xl font-semibold">
              Shipping Address
            </h2>

            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium"
              >
                Full Name
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                value={address.fullName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="Enter your full name"
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium"
              >
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                value={address.phone}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
                maxLength={10}
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="Enter 10-digit mobile number"
              />
            </div>

            {/* Address */}
            <div>
              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium"
              >
                Full Address
              </label>

              <textarea
                id="address"
                name="address"
                value={address.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="House number, street, area"
              />
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="city"
                className="mb-2 block text-sm font-medium"
              >
                City
              </label>

              <input
                id="city"
                name="city"
                type="text"
                value={address.city}
                onChange={handleChange}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="Enter city"
              />
            </div>

            {/* State */}
            <div>
              <label
                htmlFor="state"
                className="mb-2 block text-sm font-medium"
              >
                State
              </label>

              <input
                id="state"
                name="state"
                type="text"
                value={address.state}
                onChange={handleChange}
                required
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="Enter state"
              />
            </div>

            {/* PIN Code */}
            <div>
              <label
                htmlFor="pincode"
                className="mb-2 block text-sm font-medium"
              >
                PIN Code
              </label>

              <input
                id="pincode"
                name="pincode"
                type="text"
                value={address.pincode}
                onChange={handleChange}
                required
                pattern="[0-9]{6}"
                maxLength={6}
                className="w-full rounded-lg border p-3 outline-none focus:border-black"
                placeholder="Enter 6-digit PIN code"
              />
            </div>

            {/* Payment Error */}
            {(paymentError || razorpayError) && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {paymentError ||
                  razorpayError?.message ||
                  "Razorpay initialization failed."}
              </p>
            )}

            {/* Payment Button */}
            <button
              type="submit"
              disabled={isProcessing || isLoading}
              className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading
                ? "Loading Payment..."
                : isProcessing
                ? "Processing..."
                : `Pay ₹${total.toFixed(2)}`}
            </button>

            <p className="text-center text-xs text-gray-500">
              Secure payment powered by Razorpay Test Mode.
            </p>
          </form>

          {/* Order Summary */}
          <div className="h-fit rounded-xl bg-white p-6 shadow-sm">

            <h2 className="mb-5 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">

              {cartItems.map((item) => {
                const productId = item._id;

                const image =
                  item.images?.[0]?.url || item.image;

                return (
                  <div
                    key={productId}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-3">

                      {image && (
                        <img
                          src={image}
                          alt={item.name}
                          className="h-14 w-14 rounded-lg object-cover"
                        />
                      )}

                      <div>
                        <p className="font-medium">
                          {item.name}
                        </p>

                        <p className="text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>

                    </div>

                    <span className="whitespace-nowrap font-medium">
                      ₹
                      {(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                );
              })}

            </div>

            {/* Price Details */}
            <div className="mt-6 space-y-3 border-t pt-4 text-sm">

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Subtotal
                </span>

                <span>
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Shipping
                </span>

                <span>
                  {shippingFee === 0
                    ? "Free"
                    : `₹${shippingFee.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between border-t pt-4 text-base font-bold">
                <span>Total</span>

                <span>
                  ₹{total.toFixed(2)}
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </main>
  );
}

export default CheckoutPage;
