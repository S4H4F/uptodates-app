"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
    const {
        items,
        isOpen,
        totalItems,
        totalPrice,
        closeCart,
        removeItem,
        updateQuantity,
    } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/60 z-50 animate-fade-in"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-brand-brown z-50 animate-slide-in-right flex flex-col border-l border-brand-gold/15">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-brand-gold/15">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="w-5 h-5 text-brand-gold" />
                        <h2 className="font-serif text-xl text-brand-cream">Your Cart</h2>
                        <span className="text-brand-muted text-sm">
                            ({totalItems} {totalItems === 1 ? "item" : "items"})
                        </span>
                    </div>
                    <button
                        onClick={closeCart}
                        className="p-2 text-brand-muted hover:text-brand-cream transition-colors duration-300 rounded-full hover:bg-brand-brown-light"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                            <ShoppingBag className="w-16 h-16 text-brand-gold/30" />
                            <p className="text-brand-muted font-serif text-lg">
                                Your cart is empty
                            </p>
                            <p className="text-brand-muted/60 text-sm">
                                Discover our exquisite chocolate dates collection
                            </p>
                            <button
                                onClick={closeCart}
                                className="btn-primary mt-4 bg-brand-gold text-brand-brown px-6 py-3 rounded-lg font-semibold text-sm"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {items.map((item) => (
                                <div
                                    key={item.product.id}
                                    className="flex gap-4 p-4 bg-brand-brown-light/50 rounded-xl border border-brand-gold/10"
                                >
                                    {/* Product Image */}
                                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-brand-brown-light">
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-serif text-brand-cream text-sm truncate">
                                            {item.product.name}
                                        </h3>
                                        <p className="text-brand-gold font-semibold text-sm mt-1">
                                            ৳{item.product.price.toLocaleString()}
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center justify-between mt-3">
                                            <div className="flex items-center gap-2 bg-brand-brown rounded-lg border border-brand-gold/20">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="p-1.5 text-brand-muted hover:text-brand-gold transition-colors"
                                                >
                                                    <Minus className="w-3.5 h-3.5" />
                                                </button>
                                                <span className="text-brand-cream text-sm font-medium w-6 text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="p-1.5 text-brand-muted hover:text-brand-gold transition-colors"
                                                >
                                                    <Plus className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.product.id)}
                                                className="p-1.5 text-brand-muted/50 hover:text-red-400 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-brand-gold/15 space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-brand-muted text-sm">Subtotal</span>
                            <span className="text-brand-cream font-serif text-lg">
                                ৳{totalPrice.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-brand-muted/60 text-xs">
                            Shipping calculated at checkout
                        </p>
                        <Link
                            href="/checkout"
                            onClick={closeCart}
                            className="btn-primary block w-full bg-brand-gold text-brand-brown py-3.5 rounded-lg font-semibold text-center text-sm tracking-wide uppercase"
                        >
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
