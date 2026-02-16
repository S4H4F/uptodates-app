"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { totalItems, openCart } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "glass-effect py-3"
                : "bg-transparent py-5"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-brand-gold/40 group-hover:border-brand-gold transition-colors duration-300">
                        <Image
                            src="/assets/logo.png"
                            alt="Up to Dates"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    <span className="hidden sm:block font-serif text-xl text-brand-cream tracking-wider group-hover:text-brand-gold transition-colors duration-300">
                        Up to Dates
                    </span>
                </Link>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link
                        href="/"
                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        Home
                    </Link>
                    <Link
                        href="/#products"
                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        Collection
                    </Link>
                    <Link
                        href="/#about"
                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        Our Story
                    </Link>
                    <Link
                        href="/#faq"
                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        FAQ
                    </Link>
                    <Link
                        href="/checkout"
                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
                    >
                        Checkout
                    </Link>
                </div>

                {/* Cart + Mobile Menu */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={openCart}
                        className="relative p-2 text-brand-cream hover:text-brand-gold transition-colors duration-300"
                        aria-label="Open cart"
                    >
                        <ShoppingBag className="w-6 h-6" />
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold text-brand-brown text-xs font-bold rounded-full flex items-center justify-center animate-fade-in">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-brand-cream hover:text-brand-gold transition-colors duration-300"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass-effect mt-2 mx-4 rounded-xl p-6 animate-fade-in">
                    <div className="flex flex-col gap-4">
                        <Link
                            href="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-brand-cream hover:text-brand-gold transition-colors duration-300 text-base font-medium tracking-wide py-2 border-b border-brand-gold/10"
                        >
                            Home
                        </Link>
                        <Link
                            href="/#products"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-brand-cream hover:text-brand-gold transition-colors duration-300 text-base font-medium tracking-wide py-2 border-b border-brand-gold/10"
                        >
                            Collection
                        </Link>
                        <Link
                            href="/#about"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-brand-cream hover:text-brand-gold transition-colors duration-300 text-base font-medium tracking-wide py-2 border-b border-brand-gold/10"
                        >
                            Our Story
                        </Link>
                        <Link
                            href="/#faq"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-brand-cream hover:text-brand-gold transition-colors duration-300 text-base font-medium tracking-wide py-2 border-b border-brand-gold/10"
                        >
                            FAQ
                        </Link>
                        <Link
                            href="/checkout"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-brand-cream hover:text-brand-gold transition-colors duration-300 text-base font-medium tracking-wide py-2"
                        >
                            Checkout
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
