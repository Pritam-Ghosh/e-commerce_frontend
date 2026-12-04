
"use client";

import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import {
    removeFromCart,
    updateCartQuantity,
} from "@/redux/slice/CartSlice";

import { Button } from "@/components/ui/button";

export default function CartPage() {
    const dispatch = useDispatch();
    const router = useRouter();

    const cartItems = useSelector(
        (state) => state.cart.cartItems
    );

    const loading = useSelector(
        (state) => state.cart.loading
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const handleQuantityChange = (item, quantity) => {
        if (quantity < 1 || quantity > item.stock) return;

        dispatch(
            updateCartQuantity({
                productId: item._id,
                quantity,
            })
        );
    };

    const handleRemove = (productId) => {
        dispatch(removeFromCart(productId));
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-bold">
                    Your cart is empty
                </h1>

                <p className="text-gray-500">
                    Add some products to your cart to get started.
                </p>

                <Button onClick={() => router.push("/shop")}>
                    Continue Shopping
                </Button>
            </div>
        );
    }

    return (
        <main className="mx-auto min-h-screen max-w-6xl px-4 py-10">
            <h1 className="mb-8 text-3xl font-bold">
                Shopping Cart
            </h1>

            <div className="grid gap-8 lg:grid-cols-3">

                {/* Cart Items */}
                <div className="space-y-4 lg:col-span-2">

                    {cartItems.map((item) => {
                        const productImage = item.images?.[0]?.url;

                        return (
                            <div
                                key={item._id}
                                className="flex flex-wrap items-center gap-4 rounded-xl border bg-white p-4"
                            >

                                {/* Product Image */}
                                {productImage && (
                                    <img
                                        src={productImage}
                                        alt={item.name}
                                        className="h-20 w-20 rounded-lg object-contain"
                                    />
                                )}

                                {/* Product Information */}
                                <div className="min-w-[120px] flex-1">
                                    <h2 className="font-semibold">
                                        {item.name}
                                    </h2>

                                    <p className="text-gray-500">
                                        ₹{item.price}
                                    </p>
                                </div>

                                {/* Quantity Selector */}
                                <div className="flex items-center gap-3">

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={loading || item.quantity <= 1}
                                        onClick={() =>
                                            handleQuantityChange(
                                                item,
                                                item.quantity - 1
                                            )
                                        }
                                    >
                                        -
                                    </Button>

                                    <span>{item.quantity}</span>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={
                                            loading ||
                                            item.quantity >= item.stock
                                        }
                                        onClick={() =>
                                            handleQuantityChange(
                                                item,
                                                item.quantity + 1
                                            )
                                        }
                                    >
                                        +
                                    </Button>

                                </div>

                                {/* Item Total */}
                                <p className="font-semibold">
                                    ₹{item.price * item.quantity}
                                </p>

                                {/* Remove Product */}
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    disabled={loading}
                                    onClick={() =>
                                        handleRemove(item._id)
                                    }
                                >
                                    Remove
                                </Button>

                            </div>
                        );
                    })}

                </div>

                {/* Order Summary */}
                <div className="h-fit rounded-xl border bg-white p-6">

                    <h2 className="mb-5 text-xl font-bold">
                        Order Summary
                    </h2>

                    <div className="flex justify-between border-b pb-4">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-4 font-bold">
                        <span>Total</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>

                    <Button className="w-full">
                        Proceed to Checkout
                    </Button>

                </div>
            </div>
        </main>
    );
}
