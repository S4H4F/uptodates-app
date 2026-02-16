"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    return (
        <div className="product-card group bg-brand-brown-light/40 rounded-2xl overflow-hidden border border-brand-gold/10">
            {/* Image */}
            <Link href={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/60 via-transparent to-transparent z-10" />
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {product.badge && (
                    <span className="absolute top-4 left-4 z-20 bg-brand-gold text-brand-brown text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {product.badge}
                    </span>
                )}
            </Link>

            {/* Content */}
            <div className="p-5">
                <Link href={`/product/${product.slug}`}>
                    <h3 className="font-serif text-brand-cream text-lg group-hover:text-brand-gold transition-colors duration-300">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-brand-muted text-sm mt-1 line-clamp-2">
                    {product.shortDescription}
                </p>

                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-baseline gap-2">
                        <span className="text-brand-gold font-semibold text-lg">
                            ৳{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                            <span className="text-brand-muted/50 text-sm line-through">
                                ৳{product.originalPrice.toLocaleString()}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product);
                        }}
                        className="btn-primary flex items-center gap-2 bg-brand-gold text-brand-brown px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-gold-dark transition-colors"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        <span className="hidden sm:inline">Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
