import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CartDrawer from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Up to Dates | Luxury Chocolate Dates for Ramadan",
  description:
    "Handcrafted premium Belgian chocolate dates from Dhaka, Bangladesh. The perfect luxury gift for Ramadan, Eid, and special occasions. Cash on Delivery available.",
  keywords: [
    "chocolate dates",
    "ramadan gift",
    "luxury dates",
    "belgian chocolate",
    "eid gift",
    "dhaka",
    "bangladesh",
    "up to dates",
    "iftar gift",
    "corporate gift dhaka",
  ],
  openGraph: {
    title: "Up to Dates — Luxury Chocolate Dates",
    description:
      "Handcrafted Belgian chocolate dates, the perfect Ramadan & Eid gift. Delivered across Bangladesh with Cash on Delivery.",
    siteName: "Up to Dates",
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Up to Dates — Luxury Chocolate Dates",
    description:
      "Handcrafted Belgian chocolate dates. Premium gifting for Ramadan & Eid. Order now!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
