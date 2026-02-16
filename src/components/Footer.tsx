import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brand-brown-dark border-t border-brand-gold/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand Column */}
                    <div className="flex flex-col items-start gap-4">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-brand-gold/30">
                                <Image
                                    src="/assets/logo.png"
                                    alt="Up to Dates"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="font-serif text-xl text-brand-cream tracking-wider">
                                Up to Dates
                            </span>
                        </Link>
                        <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
                            Handcrafted luxury chocolate dates made with premium Belgian
                            chocolate, designed for the moments that matter most.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-brand-gold text-lg mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { label: "Home", href: "/" },
                                { label: "Collection", href: "/#products" },
                                { label: "Our Story", href: "/#about" },
                                { label: "FAQ", href: "/#faq" },
                                { label: "Checkout", href: "/checkout" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-brand-muted hover:text-brand-gold transition-colors duration-300 text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-brand-gold text-lg mb-4">
                            Contact Us
                        </h4>
                        <ul className="space-y-3 text-brand-muted text-sm">
                            <li>📍 Dhaka, Bangladesh</li>
                            <li>📞 +880 1XXX-XXXXXX</li>
                            <li>✉️ hello@uptodates.com</li>
                            <li className="pt-2">
                                <span className="text-brand-gold text-xs uppercase tracking-wider">
                                    Delivery across Bangladesh
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-brand-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-brand-muted/60 text-xs">
                        © {new Date().getFullYear()} Up to Dates. All rights reserved.
                    </p>
                    <p className="text-brand-muted/60 text-xs flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-brand-gold" /> in Dhaka
                    </p>
                </div>
            </div>
        </footer>
    );
}
