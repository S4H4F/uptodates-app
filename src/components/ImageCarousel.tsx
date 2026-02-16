"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageCarouselProps {
    images: string[];
    productName: string;
}

export default function ImageCarousel({ images, productName }: ImageCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [touchStart, setTouchStart] = useState<number | null>(null);

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const goToPrev = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.touches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStart === null) return;
        const diff = touchStart - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToNext();
            else goToPrev();
        }
        setTouchStart(null);
    };

    return (
        <div className="relative">
            {/* Main Image */}
            <div
                className="relative aspect-square rounded-2xl overflow-hidden bg-brand-brown-light"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <Image
                    src={images[currentIndex]}
                    alt={`${productName} - Image ${currentIndex + 1}`}
                    fill
                    className="object-cover transition-opacity duration-500"
                    priority
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={goToPrev}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-brown/70 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-cream hover:bg-brand-brown hover:text-brand-gold transition-all duration-300"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={goToNext}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-brown/70 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-cream hover:bg-brand-brown hover:text-brand-gold transition-all duration-300"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </>
                )}
            </div>

            {/* Dots indicator */}
            {images.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? "bg-brand-gold w-8"
                                    : "bg-brand-gold/30 hover:bg-brand-gold/50"
                                }`}
                        />
                    ))}
                </div>
            )}

            {/* Thumbnails (desktop) */}
            {images.length > 1 && (
                <div className="hidden md:flex gap-3 mt-4">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${index === currentIndex
                                    ? "border-brand-gold"
                                    : "border-brand-gold/20 hover:border-brand-gold/50"
                                }`}
                        >
                            <Image
                                src={image}
                                alt={`${productName} thumbnail ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
