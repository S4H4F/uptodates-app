import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center max-w-md">
                {/* Decorative 404 */}
                <div className="relative mb-8">
                    <span className="font-serif text-[8rem] sm:text-[10rem] leading-none text-brand-gold/10 select-none">
                        404
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <p className="font-serif text-2xl text-brand-gold">
                                🍫
                            </p>
                        </div>
                    </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl text-brand-cream mb-4">
                    Page Not Found
                </h1>
                <p className="text-brand-muted text-base mb-8 leading-relaxed">
                    Looks like this page has been savored already. Let&apos;s get you
                    back to our delicious collection.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="btn-primary inline-flex items-center gap-2 bg-brand-gold text-brand-brown px-6 py-3 rounded-xl font-semibold text-sm tracking-wide uppercase"
                    >
                        <Home className="w-4 h-4" />
                        Go Home
                    </Link>
                    <Link
                        href="/#products"
                        className="inline-flex items-center gap-2 border border-brand-gold/40 text-brand-gold px-6 py-3 rounded-xl font-medium text-sm tracking-wide hover:bg-brand-gold/10 transition-all duration-300"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Browse Collection
                    </Link>
                </div>
            </div>
        </div>
    );
}
