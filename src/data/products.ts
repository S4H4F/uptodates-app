import { Product } from "@/types";

export const products: Product[] = [
    {
        id: "1",
        slug: "royal-ramadan-box",
        name: "Royal Ramadan Box",
        price: 2490,
        originalPrice: 2990,
        description:
            "An opulent collection of 24 premium Medjool dates, each hand-dipped in velvety Belgian dark chocolate and adorned with edible gold leaf, crushed pistachios, and rose petals. Presented in our signature mahogany gift box lined with burgundy silk, this is the ultimate expression of Ramadan generosity. Perfect for impressing family, friends, or corporate partners during Iftar gatherings.",
        shortDescription:
            "24pc Belgian chocolate dates with gold leaf & pistachios",
        images: [
            "/assets/products/royal-ramadan-box-1.jpg",
            "/assets/products/royal-ramadan-box-2.jpg",
            "/assets/products/royal-ramadan-box-3.jpg",
        ],
        category: "Gift Boxes",
        badge: "Best Seller",
        weight: "480g",
        inStock: true,
    },
    {
        id: "2",
        slug: "classic-dates-collection",
        name: "Classic Dates Collection",
        price: 1690,
        description:
            "Twelve exquisite Medjool dates enrobed in premium Belgian milk and dark chocolate, finished with a delicate drizzle of white chocolate and a sprinkle of Himalayan pink salt. Each piece is a symphony of sweet and savory, wrapped in our elegant matte black box. An ideal gift for those who appreciate the finer things in life.",
        shortDescription: "12pc Belgian chocolate dates with Himalayan salt",
        images: [
            "/assets/products/classic-collection-1.jpg",
            "/assets/products/classic-collection-2.jpg",
            "/assets/products/classic-collection-3.jpg",
        ],
        category: "Gift Boxes",
        weight: "250g",
        inStock: true,
    },
    {
        id: "3",
        slug: "pistachio-paradise",
        name: "Pistachio Paradise",
        price: 1890,
        originalPrice: 2190,
        description:
            "A luxurious assortment of 16 dates stuffed with whole roasted pistachios from Bronte, Sicily, then drenched in creamy Belgian white chocolate. The crunch of the pistachio against the soft date and smooth chocolate creates an unforgettable taste experience. Beautifully packaged in our forest-green velvet box.",
        shortDescription:
            "16pc pistachio-stuffed dates in white Belgian chocolate",
        images: [
            "/assets/products/pistachio-paradise-1.jpg",
            "/assets/products/pistachio-paradise-2.jpg",
            "/assets/products/pistachio-paradise-3.jpg",
        ],
        category: "Signature",
        badge: "New",
        weight: "350g",
        inStock: true,
    },
    {
        id: "4",
        slug: "dark-truffle-dates",
        name: "Dark Truffle Dates",
        price: 2190,
        description:
            "For the true chocolate connoisseur: 12 premium Ajwa dates filled with a rich, ganache-like dark chocolate truffle center, then double-coated in 72% Belgian dark chocolate. Finished with a subtle dusting of Dutch cocoa powder. An intensely indulgent experience presented in our signature copper-foil box.",
        shortDescription: "12pc dark truffle-filled dates in 72% dark chocolate",
        images: [
            "/assets/products/dark-truffle-1.jpg",
            "/assets/products/dark-truffle-2.jpg",
            "/assets/products/dark-truffle-3.jpg",
        ],
        category: "Signature",
        weight: "280g",
        inStock: true,
    },
    {
        id: "5",
        slug: "eid-celebration-hamper",
        name: "Eid Celebration Hamper",
        price: 4990,
        originalPrice: 5490,
        description:
            "The grandest gesture of celebration. This lavish hamper includes our Royal Ramadan Box (24pc), a jar of premium chocolate date spread, a selection of chocolate-covered nuts, and a handwritten calligraphy greeting card. Everything is arranged in a stunning woven basket adorned with satin ribbons. The perfect Eid gift to make a lasting impression.",
        shortDescription: "Premium hamper with dates, spread, nuts & greeting",
        images: [
            "/assets/products/eid-hamper-1.jpg",
            "/assets/products/eid-hamper-2.jpg",
            "/assets/products/eid-hamper-3.jpg",
        ],
        category: "Hampers",
        badge: "Limited Edition",
        weight: "1.2kg",
        inStock: true,
    },
    {
        id: "6",
        slug: "almond-crunch-bites",
        name: "Almond Crunch Bites",
        price: 1490,
        description:
            "A delightful box of 12 premium dates filled with roasted California almonds and coated in smooth Belgian milk chocolate with a caramelized almond crunch topping. The perfect balance of textures and flavors that makes every bite a celebration. Presented in our elegant ivory gift box.",
        shortDescription: "12pc almond-stuffed dates in milk chocolate",
        images: [
            "/assets/products/almond-crunch-1.jpg",
            "/assets/products/almond-crunch-2.jpg",
            "/assets/products/almond-crunch-3.jpg",
        ],
        category: "Signature",
        weight: "260g",
        inStock: true,
    },
];
