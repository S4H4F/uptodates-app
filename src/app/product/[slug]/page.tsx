"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { ShoppingBag, Shield, Truck, Package, Star, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ImageCarousel from "@/components/ImageCarousel";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = use(params);
    const product = products.find((p) => p.slug === slug);
    const { addItem } = useCart();

    if (!product) {
        notFound();
    }

    const relatedProducts = products
        .filter((p) => p.id !== product.id)
        .slice(0, 3);

    return (
        <>
            <div className="pt-24 pb-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <Link
                        href="/#products"
                        className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-gold transition-colors duration-300 mb-8 text-sm"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to Collection
                    </Link>

                    {/* Product Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                        {/* Left: Image Gallery */}
                        <div>
                            <ImageCarousel
                                images={product.images}
                                productName={product.name}
                            />
                        </div>

                        {/* Right: Product Info */}
                        <div className="flex flex-col">
                            {/* Badge */}
                            {product.badge && (
                                <span className="inline-block self-start bg-brand-gold/15 text-brand-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border border-brand-gold/30">
                                    {product.badge}
                                </span>
                            )}

                            {/* Title */}
                            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream leading-tight">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mt-3">
                                <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-4 h-4 text-brand-gold fill-brand-gold"
                                        />
                                    ))}
                                </div>
                                <span className="text-brand-muted text-sm">(48 reviews)</span>
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline gap-3 mt-6">
                                <span className="font-serif text-3xl text-brand-gold">
                                    ৳{product.price.toLocaleString()}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-brand-muted/50 text-lg line-through">
                                        ৳{product.originalPrice.toLocaleString()}
                                    </span>
                                )}
                                {product.originalPrice && (
                                    <span className="bg-red-500/20 text-red-300 text-xs font-bold px-2 py-0.5 rounded-full">
                                        Save ৳
                                        {(product.originalPrice - product.price).toLocaleString()}
                                    </span>
                                )}
                            </div>

                            {/* Divider */}
                            <div className="w-full h-px bg-brand-gold/15 my-6" />

                            {/* Description */}
                            <p className="text-brand-muted leading-relaxed text-base">
                                {product.description}
                            </p>

                            {/* Details */}
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                {product.weight && (
                                    <div className="flex items-center gap-3 p-3 bg-brand-brown-light/50 rounded-lg border border-brand-gold/10">
                                        <Package className="w-5 h-5 text-brand-gold" />
                                        <div>
                                            <p className="text-brand-cream text-sm font-medium">
                                                Weight
                                            </p>
                                            <p className="text-brand-muted text-xs">
                                                {product.weight}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 p-3 bg-brand-brown-light/50 rounded-lg border border-brand-gold/10">
                                    <Shield className="w-5 h-5 text-brand-gold" />
                                    <div>
                                        <p className="text-brand-cream text-sm font-medium">
                                            Quality
                                        </p>
                                        <p className="text-brand-muted text-xs">
                                            Premium Grade
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Add to Cart (Desktop) */}
                            <button
                                onClick={() => addItem(product)}
                                className="btn-primary hidden lg:flex items-center justify-center gap-3 bg-brand-gold text-brand-brown w-full py-4 rounded-xl font-semibold text-base tracking-wide uppercase mt-8"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                Add to Cart — ৳{product.price.toLocaleString()}
                            </button>

                            {/* Trust badges */}
                            <div className="flex items-center gap-6 mt-6">
                                <div className="flex items-center gap-2 text-brand-muted text-xs">
                                    <Truck className="w-4 h-4 text-brand-gold" />
                                    Free Delivery in Dhaka
                                </div>
                                <div className="flex items-center gap-2 text-brand-muted text-xs">
                                    <Shield className="w-4 h-4 text-brand-gold" />
                                    Cash on Delivery
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div className="mt-24">
                            <h2 className="font-serif text-2xl sm:text-3xl text-brand-cream mb-8 text-center">
                                You May Also Love
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                                {relatedProducts.map((p) => (
                                    <ProductCard key={p.id} product={p} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Sticky Add-to-Cart Bar (Mobile) */}
            <div className="fixed bottom-0 left-0 right-0 lg:hidden z-40 bg-brand-brown/95 backdrop-blur-md border-t border-brand-gold/15 p-4">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="text-brand-cream font-serif text-base">
                            {product.name}
                        </p>
                        <p className="text-brand-gold font-semibold">
                            ৳{product.price.toLocaleString()}
                        </p>
                    </div>
                    <button
                        onClick={() => addItem(product)}
                        className="btn-primary flex items-center gap-2 bg-brand-gold text-brand-brown px-6 py-3 rounded-xl font-semibold text-sm tracking-wide uppercase flex-shrink-0"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Cart
                    </button>
                </div>
            </div>
        </>
    );
}
