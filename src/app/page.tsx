"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  HandMetal,
  Truck,
  Star,
  Gift,
  Sparkles,
  Quote,
  ChevronDown,
  Heart,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const testimonials = [
  {
    name: "Fatima Rahman",
    location: "Gulshan, Dhaka",
    rating: 5,
    text: "The Royal Ramadan Box was absolutely stunning! The dates were fresh, the chocolate was divine, and the packaging made it the perfect Eid gift. My in-laws were so impressed!",
    product: "Royal Ramadan Box",
  },
  {
    name: "Karim Ahmed",
    location: "Dhanmondi, Dhaka",
    rating: 5,
    text: "I ordered the Pistachio Paradise for my wife and she loved it. The combination of crunchy pistachios with creamy white chocolate and sweet dates is out of this world. Will definitely order again!",
    product: "Pistachio Paradise",
  },
  {
    name: "Nusrat Jahan",
    location: "Chittagong",
    rating: 5,
    text: "Perfect iftar treat! We ordered the Dark Truffle Dates and they became the highlight of our iftar table. The ganache center is incredible. Delivery was fast too!",
    product: "Dark Truffle Dates",
  },
  {
    name: "Tanvir Hasan",
    location: "Uttara, Dhaka",
    rating: 5,
    text: "Sent the Eid Celebration Hamper to my parents abroad-packed so beautifully. They said it was the best gift they have ever received. Thank you, Up to Dates!",
    product: "Eid Celebration Hamper",
  },
];

const faqs = [
  {
    question: "What makes your chocolate dates different from others?",
    answer:
      "We use only premium Medjool and Ajwa dates paired with genuine Belgian chocolate — not compound chocolate. Every piece is handcrafted by our artisan chocolatiers in Dhaka, ensuring consistent quality and an unforgettable taste experience. We never use preservatives or artificial flavors.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Simply browse our collection, add items to your cart, and proceed to checkout. You can also order directly via WhatsApp by clicking the green button on the bottom right. We accept Cash on Delivery and mobile banking (bKash/Nagad).",
  },
  {
    question: "Do you deliver outside of Dhaka?",
    answer:
      "Yes! We deliver across all of Bangladesh. Orders within Dhaka are delivered within 24 hours. Outside Dhaka, delivery takes 2-3 business days via our trusted courier partners. Orders above ৳2,000 qualify for free delivery.",
  },
  {
    question: "How should I store the chocolate dates?",
    answer:
      "For best freshness, store in a cool, dry place (18-22°C). If refrigerated, bring to room temperature 15 minutes before serving for the best flavor and texture. Our chocolate dates stay fresh for up to 3 weeks when stored properly.",
  },
  {
    question: "Can I customize a gift box for a special occasion?",
    answer:
      "Absolutely! We offer custom gift boxes for weddings, corporate events, and special celebrations. Contact us via WhatsApp or email at hello@uptodates.com with your requirements, and we will create something truly special for you.",
  },
  {
    question: "What is your return and refund policy?",
    answer:
      "Your satisfaction is our priority. If you receive damaged or incorrect items, contact us within 24 hours of delivery with photos, and we will arrange a replacement or full refund. Due to the perishable nature of our products, returns are not accepted for taste preference.",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient (no image needed) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(74, 40, 16, 0.8) 0%, rgba(57,26,5,1) 50%), radial-gradient(ellipse at 80% 80%, rgba(226,209,161,0.08) 0%, transparent 50%)",
          }}
        />
        <div className="hero-gradient absolute inset-0" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-brand-gold/3 rounded-full blur-[100px]" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <span className="inline-block text-brand-gold text-sm font-medium tracking-[0.3em] uppercase mb-6 border border-brand-gold/30 px-5 py-2 rounded-full">
              Ramadan Collection 2026
            </span>
          </div>

          <h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-brand-cream leading-tight mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Experience the
            <br />
            <span className="text-brand-gold italic">Royal Taste</span>
            <br />
            of Ramadan
          </h1>

          <p
            className="text-brand-muted text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Indulge in our handcrafted Belgian chocolate dates — where every
            bite is a moment of pure luxury, crafted with love in Dhaka.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Link
              href="#products"
              className="btn-primary bg-brand-gold text-brand-brown px-8 py-4 rounded-xl font-semibold text-base tracking-wide uppercase inline-flex items-center gap-2"
            >
              <Gift className="w-5 h-5" />
              Shop the Collection
            </Link>
            <Link
              href="#about"
              className="border border-brand-gold/40 text-brand-gold px-8 py-4 rounded-xl font-medium text-base tracking-wide hover:bg-brand-gold/10 transition-all duration-300"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-brand-gold/40 rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-brand-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* ========== TRUST BAR ========== */}
      <section className="bg-brand-brown-dark border-y border-brand-gold/10">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {[
              {
                icon: <Award className="w-6 h-6" />,
                title: "Premium Belgian Chocolate",
                subtitle: "Finest quality ingredients",
              },
              {
                icon: <HandMetal className="w-6 h-6" />,
                title: "Handcrafted in Dhaka",
                subtitle: "Made with love & care",
              },
              {
                icon: <Truck className="w-6 h-6" />,
                title: "Cash on Delivery",
                subtitle: "Available nationwide",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-4 py-2"
              >
                <div className="text-brand-gold">{item.icon}</div>
                <div>
                  <p className="text-brand-cream text-sm font-semibold">
                    {item.title}
                  </p>
                  <p className="text-brand-muted/70 text-xs">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section id="products" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-brand-gold text-sm font-medium tracking-[0.2em] uppercase">
              Curated for You
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream mt-3 mb-4">
              Ramadan Essentials
            </h2>
            <div className="w-20 h-0.5 bg-brand-gold mx-auto mb-4" />
            <p className="text-brand-muted text-base max-w-xl mx-auto">
              Each piece is a testament to the art of chocolate making —
              perfect for gifting, sharing, or savoring alone.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 stagger-children">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section className="py-20 bg-brand-brown-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold text-sm font-medium tracking-[0.2em] uppercase">
              What Our Customers Say
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream mt-3 mb-4">
              Loved by <span className="text-brand-gold italic">Thousands</span>
            </h2>
            <div className="w-20 h-0.5 bg-brand-gold mx-auto mb-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="relative bg-brand-brown/60 rounded-2xl p-6 sm:p-8 border border-brand-gold/10 hover:border-brand-gold/25 transition-all duration-500 group"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors duration-500" />

                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-brand-gold fill-brand-gold"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-brand-muted leading-relaxed text-sm sm:text-base mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-brand-cream font-semibold text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-brand-muted/60 text-xs flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </p>
                  </div>
                  <span className="text-brand-gold/50 text-xs font-medium bg-brand-gold/5 px-2.5 py-1 rounded-full border border-brand-gold/10">
                    {testimonial.product}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Overall Rating */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-brand-brown/50 px-6 py-3 rounded-full border border-brand-gold/15">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-brand-gold fill-brand-gold"
                  />
                ))}
              </div>
              <span className="text-brand-cream text-sm font-medium">
                4.9/5
              </span>
              <span className="text-brand-muted text-xs">
                from 500+ reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== ABOUT / STORY SECTION ========== */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <span className="text-brand-gold text-sm font-medium tracking-[0.2em] uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mt-3 mb-6">
                A Tradition of
                <br />
                <span className="text-brand-gold italic">Exquisite Taste</span>
              </h2>
              <div className="space-y-4 text-brand-muted leading-relaxed">
                <p>
                  Born in the heart of Dhaka, Up to Dates is a labor of love
                  that brings together the finest Medjool dates and premium
                  Belgian chocolate to create an experience that transcends
                  the ordinary.
                </p>
                <p>
                  Every piece in our collection is meticulously handcrafted by
                  our artisan chocolatiers, who pour their passion into each
                  creation. From the careful selection of dates to the precise
                  tempering of chocolate, no detail is too small.
                </p>
                <p>
                  Whether it&apos;s Ramadan, Eid, or any occasion worth
                  celebrating, our chocolate dates are designed to make every
                  moment unforgettable.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-brand-gold/15">
                {[
                  { value: "5000+", label: "Happy Customers" },
                  { value: "100%", label: "Handmade" },
                  { value: "24hr", label: "Fresh Delivery" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="font-serif text-2xl text-brand-gold">
                      {stat.value}
                    </p>
                    <p className="text-brand-muted text-xs mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Decorative */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-brown-light border border-brand-gold/10 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Sparkles className="w-16 h-16 text-brand-gold/40 mx-auto mb-6" />
                    <p className="font-serif text-2xl text-brand-cream mb-2">
                      Crafted with
                    </p>
                    <p className="font-serif text-3xl text-brand-gold italic">
                      Passion & Pride
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-brand-gold fill-brand-gold"
                        />
                      ))}
                    </div>
                    <p className="text-brand-muted text-sm mt-3">
                      4.9 / 5 from 500+ reviews
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating decorative card */}
              <div className="absolute -bottom-6 -left-6 bg-brand-brown p-5 rounded-xl border border-brand-gold/20 shadow-2xl">
                <p className="text-brand-gold font-serif text-lg">🏆</p>
                <p className="text-brand-cream text-sm font-semibold mt-1">
                  Best Gift Brand
                </p>
                <p className="text-brand-muted text-xs">Dhaka 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS / PROCESS ========== */}
      <section className="py-20 bg-brand-brown-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold text-sm font-medium tracking-[0.2em] uppercase">
              Simple & Easy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream mt-3 mb-4">
              How It Works
            </h2>
            <div className="w-20 h-0.5 bg-brand-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <Gift className="w-8 h-8" />,
                title: "Choose Your Box",
                description:
                  "Browse our curated collection of luxury chocolate dates and pick the perfect gift box.",
              },
              {
                step: "02",
                icon: <Phone className="w-8 h-8" />,
                title: "Place Your Order",
                description:
                  "Order online or via WhatsApp. We accept Cash on Delivery and bKash/Nagad payments.",
              },
              {
                step: "03",
                icon: <Truck className="w-8 h-8" />,
                title: "Fast Delivery",
                description:
                  "Receive your order within 24 hours in Dhaka. Beautifully wrapped and ready to gift.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative text-center p-8 rounded-2xl bg-brand-brown/40 border border-brand-gold/10 hover:border-brand-gold/25 transition-all duration-500 group"
              >
                <span className="absolute top-4 right-4 font-serif text-4xl text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors duration-500">
                  {item.step}
                </span>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-gold/10 text-brand-gold mb-6 group-hover:bg-brand-gold/15 transition-colors duration-500">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl text-brand-cream mb-3">
                  {item.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FAQ SECTION ========== */}
      <section id="faq" className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold text-sm font-medium tracking-[0.2em] uppercase">
              Got Questions?
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream mt-3 mb-4">
              Frequently Asked{" "}
              <span className="text-brand-gold italic">Questions</span>
            </h2>
            <div className="w-20 h-0.5 bg-brand-gold mx-auto" />
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-brand-brown-light/30 rounded-xl border border-brand-gold/10 overflow-hidden transition-all duration-300 hover:border-brand-gold/20"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-brand-cream font-medium text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-gold flex-shrink-0 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openFaq === index
                      ? "max-h-60 opacity-100"
                      : "max-h-0 opacity-0"
                    }`}
                >
                  <p className="px-5 pb-5 text-brand-muted text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== RAMADAN URGENCY BANNER ========== */}
      <section className="py-16 bg-brand-brown-dark relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full text-sm font-medium mb-6 border border-brand-gold/20">
            <Clock className="w-4 h-4" />
            Limited Time — Ramadan 2026
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mb-4">
            Order Before Ramadan &{" "}
            <span className="text-brand-gold italic">Save 15%</span>
          </h2>
          <p className="text-brand-muted text-base max-w-xl mx-auto mb-8">
            Early bird offer: Get 15% off all gift boxes when you order before
            the 1st of Ramadan. Plus complimentary premium gift wrapping with
            every order.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#products"
              className="btn-primary inline-flex items-center gap-2 bg-brand-gold text-brand-brown px-10 py-4 rounded-xl font-semibold text-base tracking-wide uppercase"
            >
              <Gift className="w-5 h-5" />
              Shop Now
            </Link>
            <a
              href="https://wa.me/8801XXXXXXXXX?text=Hi!%20I%20want%20to%20place%20an%20early%20Ramadan%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-brand-gold/40 text-brand-gold px-8 py-4 rounded-xl font-medium text-base tracking-wide hover:bg-brand-gold/10 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Order via WhatsApp
            </a>
          </div>

          {/* Trust badges row */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-brand-gold/10">
            {[
              { icon: <Truck className="w-4 h-4" />, text: "Free Delivery on ৳2,000+" },
              { icon: <Heart className="w-4 h-4" />, text: "Gift Wrapping Included" },
              { icon: <Award className="w-4 h-4" />, text: "100% Satisfaction Guarantee" },
            ].map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-brand-muted text-xs sm:text-sm"
              >
                <span className="text-brand-gold">{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
