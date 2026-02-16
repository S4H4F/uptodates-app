"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ChevronLeft,
    Banknote,
    Smartphone,
    ShieldCheck,
    Truck,
    Trash2,
    Plus,
    Minus,
    CheckCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
    const { items, totalPrice, removeItem, updateQuantity, clearCart } =
        useCart();
    const [paymentMethod, setPaymentMethod] = useState<"cod" | "mobile">("cod");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const deliveryFee = totalPrice >= 2000 ? 0 : 100;
    const grandTotal = totalPrice + deliveryFee;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        clearCart();
    };

    if (isSubmitted) {
        return (
            <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
                <div className="max-w-md mx-auto px-4 text-center animate-fade-in-up">
                    <CheckCircle className="w-20 h-20 text-brand-gold mx-auto mb-6" />
                    <h1 className="font-serif text-3xl text-brand-cream mb-3">
                        Order Confirmed!
                    </h1>
                    <p className="text-brand-muted mb-2">
                        Thank you for your order. We&apos;ll confirm your order via WhatsApp
                        shortly.
                    </p>
                    <p className="text-brand-muted/70 text-sm mb-8">
                        Order ID: #UTD-{Math.random().toString(36).substr(2, 8).toUpperCase()}
                    </p>
                    <Link
                        href="/"
                        className="btn-primary inline-flex items-center gap-2 bg-brand-gold text-brand-brown px-8 py-3 rounded-xl font-semibold text-sm tracking-wide uppercase"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
                <div className="max-w-md mx-auto px-4 text-center">
                    <h1 className="font-serif text-3xl text-brand-cream mb-3">
                        Your cart is empty
                    </h1>
                    <p className="text-brand-muted mb-8">
                        Add some delicious chocolate dates to get started!
                    </p>
                    <Link
                        href="/"
                        className="btn-primary inline-flex items-center gap-2 bg-brand-gold text-brand-brown px-8 py-3 rounded-xl font-semibold text-sm tracking-wide uppercase"
                    >
                        Browse Collection
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 min-h-screen">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors duration-300 mb-8 text-sm"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Continue Shopping
                </Link>

                <h1 className="font-serif text-3xl sm:text-4xl text-brand-cream mb-10">
                    Checkout
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Left: Form */}
                    <div className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Contact Information */}
                            <div className="bg-brand-brown-light/30 rounded-2xl p-6 border border-brand-gold/10">
                                <h2 className="font-serif text-xl text-brand-cream mb-6">
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-brand-muted text-sm mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Enter your full name"
                                            className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-brand-muted text-sm mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="+880 1XXX-XXXXXX"
                                            className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-brand-muted text-sm mb-2">
                                            Email (optional)
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="your@email.com"
                                            className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Address */}
                            <div className="bg-brand-brown-light/30 rounded-2xl p-6 border border-brand-gold/10">
                                <h2 className="font-serif text-xl text-brand-cream mb-6">
                                    Delivery Address
                                </h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-brand-muted text-sm mb-2">
                                            Street Address *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="House no, Road no, Area"
                                            className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-brand-muted text-sm mb-2">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="Dhaka"
                                                className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-brand-muted text-sm mb-2">
                                                Postal Code
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="1200"
                                                className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-brand-muted text-sm mb-2">
                                            Delivery Note (optional)
                                        </label>
                                        <textarea
                                            rows={2}
                                            placeholder="Special instructions for delivery"
                                            className="w-full bg-brand-brown border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm resize-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-brand-brown-light/30 rounded-2xl p-6 border border-brand-gold/10">
                                <h2 className="font-serif text-xl text-brand-cream mb-6">
                                    Payment Method
                                </h2>
                                <div className="space-y-3">
                                    {/* COD */}
                                    <label
                                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 ${paymentMethod === "cod"
                                                ? "border-brand-gold bg-brand-gold/5"
                                                : "border-brand-gold/15 hover:border-brand-gold/30"
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="cod"
                                            checked={paymentMethod === "cod"}
                                            onChange={() => setPaymentMethod("cod")}
                                            className="sr-only"
                                        />
                                        <div
                                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "cod"
                                                    ? "border-brand-gold"
                                                    : "border-brand-muted/40"
                                                }`}
                                        >
                                            {paymentMethod === "cod" && (
                                                <div className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
                                            )}
                                        </div>
                                        <Banknote className="w-6 h-6 text-brand-gold" />
                                        <div className="flex-1">
                                            <p className="text-brand-cream text-sm font-semibold">
                                                Cash on Delivery
                                            </p>
                                            <p className="text-brand-muted text-xs">
                                                Pay when you receive your order
                                            </p>
                                        </div>
                                        <span className="text-brand-gold text-xs font-bold bg-brand-gold/10 px-2 py-1 rounded-full">
                                            Recommended
                                        </span>
                                    </label>

                                    {/* Mobile Payment */}
                                    <label
                                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 ${paymentMethod === "mobile"
                                                ? "border-brand-gold bg-brand-gold/5"
                                                : "border-brand-gold/15 hover:border-brand-gold/30"
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="mobile"
                                            checked={paymentMethod === "mobile"}
                                            onChange={() => setPaymentMethod("mobile")}
                                            className="sr-only"
                                        />
                                        <div
                                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "mobile"
                                                    ? "border-brand-gold"
                                                    : "border-brand-muted/40"
                                                }`}
                                        >
                                            {paymentMethod === "mobile" && (
                                                <div className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
                                            )}
                                        </div>
                                        <Smartphone className="w-6 h-6 text-brand-gold" />
                                        <div className="flex-1">
                                            <p className="text-brand-cream text-sm font-semibold">
                                                bKash / Nagad
                                            </p>
                                            <p className="text-brand-muted text-xs">
                                                Pay via mobile banking
                                            </p>
                                        </div>
                                    </label>
                                </div>

                                {paymentMethod === "mobile" && (
                                    <div className="mt-4 p-4 bg-brand-brown rounded-lg border border-brand-gold/15">
                                        <p className="text-brand-muted text-sm">
                                            💳 Send payment to:{" "}
                                            <span className="text-brand-gold font-semibold">
                                                01XXX-XXXXXX
                                            </span>{" "}
                                            (bKash Personal)
                                        </p>
                                        <div className="mt-3">
                                            <label className="block text-brand-muted text-sm mb-2">
                                                Transaction ID *
                                            </label>
                                            <input
                                                type="text"
                                                required={paymentMethod === "mobile"}
                                                placeholder="Enter your transaction ID"
                                                className="w-full bg-brand-brown-light border border-brand-gold/20 rounded-lg px-4 py-3 text-brand-cream placeholder-brand-muted/40 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Submit (Mobile) */}
                            <button
                                type="submit"
                                className="btn-primary lg:hidden w-full bg-brand-gold text-brand-brown py-4 rounded-xl font-semibold text-base tracking-wide uppercase"
                            >
                                Place Order — ৳{grandTotal.toLocaleString()}
                            </button>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-2">
                        <div className="sticky top-28 bg-brand-brown-light/30 rounded-2xl p-6 border border-brand-gold/10">
                            <h2 className="font-serif text-xl text-brand-cream mb-6">
                                Order Summary
                            </h2>

                            {/* Items */}
                            <div className="space-y-4 max-h-80 overflow-y-auto">
                                {items.map((item) => (
                                    <div
                                        key={item.product.id}
                                        className="flex gap-3 p-3 bg-brand-brown/50 rounded-lg"
                                    >
                                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-brand-brown-light">
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-brand-cream text-sm font-medium truncate">
                                                {item.product.name}
                                            </p>
                                            <p className="text-brand-gold text-sm">
                                                ৳{item.product.price.toLocaleString()}
                                            </p>
                                            <div className="flex items-center justify-between mt-1">
                                                <div className="flex items-center gap-1.5">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.product.id,
                                                                item.quantity - 1
                                                            )
                                                        }
                                                        className="w-6 h-6 flex items-center justify-center rounded bg-brand-brown border border-brand-gold/20 text-brand-muted hover:text-brand-gold"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-brand-cream text-xs w-5 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.product.id,
                                                                item.quantity + 1
                                                            )
                                                        }
                                                        className="w-6 h-6 flex items-center justify-center rounded bg-brand-brown border border-brand-gold/20 text-brand-muted hover:text-brand-gold"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.product.id)}
                                                    className="text-brand-muted/40 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="mt-6 pt-4 border-t border-brand-gold/10 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-brand-muted">Subtotal</span>
                                    <span className="text-brand-cream">
                                        ৳{totalPrice.toLocaleString()}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-brand-muted">Delivery</span>
                                    <span className="text-brand-cream">
                                        {deliveryFee === 0 ? (
                                            <span className="text-green-400">Free</span>
                                        ) : (
                                            `৳${deliveryFee}`
                                        )}
                                    </span>
                                </div>
                                {deliveryFee > 0 && (
                                    <p className="text-brand-muted/50 text-xs">
                                        Free delivery on orders above ৳2,000
                                    </p>
                                )}
                                <div className="flex justify-between pt-3 border-t border-brand-gold/10">
                                    <span className="text-brand-cream font-semibold">Total</span>
                                    <span className="text-brand-gold font-serif text-xl">
                                        ৳{grandTotal.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            {/* Submit (Desktop) */}
                            <button
                                type="submit"
                                form=""
                                onClick={(e) => {
                                    const form = document.querySelector("form");
                                    if (form) {
                                        form.requestSubmit();
                                    }
                                }}
                                className="btn-primary hidden lg:block w-full bg-brand-gold text-brand-brown py-4 rounded-xl font-semibold text-sm tracking-wide uppercase mt-6 text-center"
                            >
                                Place Order
                            </button>

                            {/* Trust */}
                            <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-brand-gold/10">
                                <div className="flex items-center gap-1.5 text-brand-muted text-xs">
                                    <ShieldCheck className="w-4 h-4 text-brand-gold" />
                                    Secure
                                </div>
                                <div className="flex items-center gap-1.5 text-brand-muted text-xs">
                                    <Truck className="w-4 h-4 text-brand-gold" />
                                    Fast Delivery
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
