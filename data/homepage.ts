import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "FIND SOMETHING\nWORTH KEEPING.",
    description: "Thoughtfully selected products for home, work, tech and everyday life.",
    ctaText: "Start Exploring",
    ctaLink: "/shop",
    secondaryCtaText: "See What's New",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroProductSlugs = [
  "enameled-dutch-oven",
  "structured-canvas-tote",
  "portable-ssd-drive",
  "jade-facial-roller-set",
] as const;

export const bentoDiscovery = [
  {
    id: "home",
    name: "Home",
    label: "Settle in",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
    size: "large" as const,
  },
  {
    id: "tech",
    name: "Tech",
    label: "Stay connected",
    href: "/categories/electronics",
    image: "/categories/electronics.jpg",
    size: "medium" as const,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    label: "Cook better",
    href: "/categories/home-kitchen",
    image: "/banners/featured.jpg",
    size: "medium" as const,
  },
  {
    id: "workspace",
    name: "Workspace",
    label: "Focus mode",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
    size: "small" as const,
  },
  {
    id: "outdoor",
    name: "Outdoor",
    label: "Get outside",
    href: "/categories/outdoor",
    image: "/categories/outdoor.jpg",
    size: "small" as const,
  },
  {
    id: "beauty",
    name: "Beauty",
    label: "Daily glow",
    href: "/categories/beauty",
    image: "/categories/beauty.jpg",
    size: "small" as const,
  },
  {
    id: "family",
    name: "Family",
    label: "Shared moments",
    href: "/categories/toys-games",
    image: "/categories/toys-games.jpg",
    size: "small" as const,
  },
  {
    id: "travel",
    name: "Travel",
    label: "Go lightly",
    href: "/categories/travel",
    image: "/categories/travel.jpg",
    size: "small" as const,
  },
];

export const lifestyleCollections = [
  {
    id: "homebody",
    name: "The Homebody",
    description: "Comfort-first finds for slow evenings in.",
    image: "/banners/about.jpg",
    href: "/categories/home-kitchen",
  },
  {
    id: "workday",
    name: "The Workday",
    description: "Tools that keep focus sharp and desks calm.",
    image: "/categories/office-supplies.jpg",
    href: "/categories/office-supplies",
  },
  {
    id: "weekend",
    name: "The Weekend",
    description: "Easy gear for parks, trails, and unplanned plans.",
    image: "/categories/outdoor.jpg",
    href: "/categories/outdoor",
  },
  {
    id: "host",
    name: "The Host",
    description: "Pieces that make gathering feel effortless.",
    image: "/categories/home-kitchen.jpg",
    href: "/shop",
  },
  {
    id: "explorer",
    name: "The Explorer",
    description: "Travel-ready essentials for lighter packing.",
    image: "/categories/travel.jpg",
    href: "/categories/travel",
  },
  {
    id: "creator",
    name: "The Creator",
    description: "Small upgrades that support making and doing.",
    image: "/categories/electronics.jpg",
    href: "/categories/electronics",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Fast Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Our friendly team is available Mon–Fri to help with orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Trusted Quality",
    description: "Every product is carefully selected for quality, value, and reliability.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageTrendingSlugs = [
  "structured-canvas-tote",
  "portable-ssd-drive",
  "jade-facial-roller-set",
  "compression-packing-cubes",
  "smart-led-bulb-kit",
  "yoga-mat",
  "modular-desk-organizer",
  "magnetic-building-tiles",
] as const;

export const homepageDealsSlugs = [
  "usb-c-multiport-hub",
  "bath-towel-set",
  "dog-bed",
  "jade-facial-roller-set",
  "dual-monitor-arm",
  "smart-led-bulb-kit",
  "underbed-storage-bins",
  "contoured-sleep-mask-set",
] as const;

export const homepageEditorialSlug = "arc-floor-lamp" as const;

export const homepageCollectionSlugs = [
  "enameled-dutch-oven",
  "structured-canvas-tote",
  "usb-c-multiport-hub",
  "vitamin-c-serum-set",
  "dual-monitor-arm",
  "silicone-baby-feeding-set",
  "collapsible-camping-lantern",
  "acupressure-mat",
  "underbed-storage-bins",
  "board-game-family",
] as const;

export const homepageBestsellerSlugs = [
  "bath-towel-set",
  "yoga-mat",
  "dog-bed",
  "structured-canvas-tote",
  "enameled-dutch-oven",
  "portable-ssd-drive",
] as const;

export const homepageFeaturedSlugs = homepageCollectionSlugs;

export const homepageNewArrivalSlugs = [
  "night-sky-projector",
  "crossbody-day-bag",
  "adjustable-dumbbell-pair",
  "compression-packing-cubes",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "THERE'S ALWAYS SOMETHING NEW.",
  description: "Discover products selected to make everyday life a little better.",
  buttonText: "Explore Everything →",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "Curated for everyday discovery.",
  description:
    "KW VENTURES LLC brings together thoughtfully selected products across home, work, tech, and everyday life. We focus on useful finds, clear value, and a smooth shopping experience from browsing to checkout.",
  checklist: [
    "Curated selection across 16 categories",
    "Fresh finds for home, work, and travel",
    "Fast, reliable shipping nationwide",
    "Friendly support when you need it",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Product Collection",
  description: "A mixed edit of useful finds — some featured larger, all ready to shop.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Tech", slug: "electronics" },
  { label: "Beauty", slug: "beauty" },
  { label: "Outdoor", slug: "outdoor" },
];

export const newsletter = {
  title: "Stay In The Know.",
  description: "Get new arrivals, curated finds and exclusive offers.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
