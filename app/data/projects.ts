// Path: /app/data/projects.ts
// Single source of truth for portfolio projects.
// Used by the home "Work" section, /projects, /projects/[slug] and the sitemap.
// To add a project: add an entry here and its images to /public/images/projects/<slug>/.

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  url: string;
  tagline: string;
  summary: string;
  metaDescription: string;
  overview: string[];
  features: string[];
  tech: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  mobile: ProjectImage;
  ogImage: string;
  featured?: boolean;
  /** A concept store we designed and built to show our work (not a paying client). */
  concept?: boolean;
  /** Optional custom page title for search results (otherwise "<title>: <category> Case Study"). */
  seoTitle?: string;
  /** Search phrases this case study should rank for. Used in meta tags and structured data; also worked into the copy. */
  keywords?: string[];
  /** Google Lighthouse scores (mobile) for the live site, out of 100. */
  scores?: { performance: number; accessibility: number; bestPractices: number; seo: number };
}

/** When and how the scores were measured. */
export const SCORES_NOTE = "Google Lighthouse, mobile test, November 2026";

const desktop = (slug: string, file: string, alt: string): ProjectImage => ({
  src: `/images/projects/${slug}/${file}`,
  alt,
  width: 1600,
  height: 1000,
});

const mobile = (slug: string, alt: string): ProjectImage => ({
  src: `/images/projects/${slug}/mobile.webp`,
  alt,
  width: 600,
  height: 1022,
});

export const projects: Project[] = [
  {
    slug: "evera-skincare",
    title: "Evéra",
    seoTitle: "Evéra: Luxury Skincare E-Commerce Website (Nigeria)",
    category: "Skincare E-Commerce",
    url: "https://evera.okuruchristian.workers.dev/",
    tagline:
      "A luxury skincare website for melanin-rich skin, made for shoppers across Nigeria.",
    summary:
      "A concept luxury skincare store for melanin-rich skin, designed and built by Kylva. Warm golden tones, editorial type, shop by skin concern, a skin quiz and routine sets, with Paystack checkout in naira.",
    metaDescription:
      "Evéra: a luxury skincare e-commerce website for melanin-rich skin in Nigeria, with shop by skin concern, a skin quiz, routine sets and Paystack checkout.",
    keywords: [
      "skincare website design",
      "skincare e-commerce website",
      "luxury skincare website",
      "skincare brand website Nigeria",
      "online skincare store Nigeria",
      "skincare for melanin-rich skin",
      "skincare for dark skin",
      "dark spot serum",
      "sunscreen for dark skin",
    ],
    overview: [
      "Evéra is a luxury skincare brand from Lagos, made for melanin-rich skin: serums, cleansers, moisturisers, sunscreen and body care that fade dark spots and even skin tone with no hydroquinone and no mercury. The skincare website needed to feel as calm and premium as the products, and help shoppers in Nigeria find the right skincare for dark skin quickly.",
      "The design pairs warm golden photography with an elegant serif headline: “Your skin’s quiet luxury”. Shoppers can browse by skin concern, follow a simple four-step routine, or take a two-minute skin quiz. Ritual sets bundle complete routines at a lower price, and a skincare journal answers the questions people search for, like how to fade dark spots or choose a sunscreen for dark skin with no white cast.",
    ],
    features: [
      "Shop by skin concern: dark spots and uneven tone, breakouts, dullness, dryness, fine lines, texture and pores",
      "Two-minute skin quiz that builds a personal skincare routine",
      "Four-step routine (cleanse, treat, moisturise, protect) and discounted ritual sets",
      "Product pages with key ingredients, how to use, full ingredient lists and verified-buyer reviews",
      "Skincare journal with guides on fading dark spots, sunscreen for dark skin and routines for Lagos weather",
      "Customer accounts with favourites and order tracking",
      "Secure Paystack checkout by card, bank transfer or USSD, with delivery across Nigeria",
    ],
    tech: ["Next.js", "Paystack", "Cloudflare Workers"],
    cover: desktop(
      "evera-skincare",
      "cover.webp",
      "Evéra luxury skincare website homepage: the headline “Your skin’s quiet luxury” over a smiling woman with melanin-rich skin, beside the Even Tone Tranexamic Serum",
    ),
    gallery: [
      desktop(
        "evera-skincare",
        "shot-2.webp",
        "Evéra skincare essentials: tranexamic acid serum, vitamin C serum, barrier cream and SPF 50 sunscreen with naira prices",
      ),
      desktop(
        "evera-skincare",
        "shot-3.webp",
        "Evéra skincare ritual sets for even tone, barrier repair and clear skin, with discounted prices",
      ),
      desktop(
        "evera-skincare",
        "shot-4.webp",
        "Evéra product page for Even Tone Tranexamic Serum, a dark spot serum for melanin-rich skin",
      ),
    ],
    mobile: mobile("evera-skincare", "Evéra skincare website on a phone"),
    ogImage: "/images/projects/evera-skincare/og.jpg",
    featured: true,
    concept: true,
  },
  {
    slug: "ringler",
    title: "Ringler",
    category: "Jewellery E-Commerce",
    url: "https://ringler.okuruchristian.workers.dev/",
    tagline:
      "An online store for lab-grown diamond engagement rings, delivered discreetly across Lagos.",
    summary:
      "A concept jewellery store for lab-grown diamond engagement rings, designed and built by Kylva. Gallery-white photography, elegant serif type and a ring builder for metal, stone size and ring size.",
    metaDescription:
      "Ringler: a luxury jewellery e-commerce website for lab-grown diamond engagement rings in Lagos, with a ring builder, shop by shape and Paystack checkout.",
    keywords: [
      "jewellery website design",
      "jewellery e-commerce website",
      "engagement ring website",
      "lab-grown diamond engagement rings",
      "jewellery store Lagos",
    ],
    overview: [
      "Ringler sells engagement rings with IGI-certified lab-grown diamonds, set by hand in 18k gold and delivered across Lagos. Most rings are bought by one person, in secret, so the store is built around that: calm, private and reassuring.",
      "The design uses soft gallery-white photography and an elegant serif headline: “Ask the question. We’ll handle the diamond.” Shoppers browse by diamond shape, compare lab-grown and mined diamonds side by side, then build their ring by choosing the metal, centre stone and ring size, with the price updating as they go. Discreet packaging, a free resize within 60 days and a private WhatsApp chat with a jeweller answer the worries buyers have before they spend.",
    ],
    features: [
      "Ring builder: choose the metal, centre-stone carat and ring size, with live pricing",
      "Shop by diamond shape: round, oval, pear, emerald, cushion and marquise",
      "Engagement rings, wedding bands and couple sets",
      "Clear details on every ring: shape, carat, colour, clarity, origin and IGI certificate",
      "Lab-grown vs mined diamond comparison that explains the price difference",
      "Surprise-friendly buying: ring size guide, free resize within 60 days and plain, insured packaging",
      "Private WhatsApp chat with a jeweller, and secure Paystack checkout by card, transfer or USSD",
    ],
    tech: ["Nuxt", "Vue", "Paystack", "Cloudflare Workers"],
    cover: desktop(
      "ringler",
      "cover.webp",
      "Ringler homepage with the headline “Ask the question. We’ll handle the diamond.” beside an oval lab-grown diamond engagement ring",
    ),
    gallery: [
      desktop(
        "ringler",
        "shot-2.webp",
        "Ringler engagement ring collection: The Adaeze, The Ife, The Amara and The Simi with naira prices",
      ),
      desktop(
        "ringler",
        "shot-3.webp",
        "Ringler section comparing lab-grown and mined diamonds beside a close-up of a diamond ring",
      ),
      desktop(
        "ringler",
        "shot-4.webp",
        "Ringler ring builder for The Adaeze with metal, centre-stone and ring size options",
      ),
    ],
    mobile: mobile("ringler", "Ringler homepage on a phone"),
    ogImage: "/images/projects/ringler/og.jpg",
    featured: true,
    concept: true,
  },
  {
    slug: "melare",
    scores: { performance: 91, accessibility: 97, bestPractices: 100, seo: 100 },
    title: "Melaré",
    category: "Skincare E-Commerce",
    url: "https://melare.vercel.app/",
    tagline:
      "A skincare store for melanin-rich skin, with a skin quiz and naira or dollar checkout.",
    summary:
      "A concept skincare store for melanin-rich skin, designed and built by Kylva. Soft blush tones, editorial type and a quiz that builds each shopper a routine, with checkout through Paystack or Flutterwave.",
    metaDescription:
      "Melaré case study: a mobile-first skincare store for melanin-rich skin, with a skin quiz, bundles, Paystack and Flutterwave checkout in naira or dollars, and full admin and customer dashboards.",
    overview: [
      "Melaré sells gentle, effective skincare for melanin-rich skin: products that fade dark spots and even tone without bleaching. The store needed to feel calm and premium, load fast on mobile data, and take payments from customers in Nigeria and abroad.",
      "The design pairs blush tones with large serif headlines and clean product photography. Shoppers can browse by skin concern, take a two-minute quiz for a personal routine, and check out as guests in naira or dollars. Behind the scenes, the owner runs everything from an admin dashboard with live order alerts, stock tracking and shipping updates.",
    ],
    features: [
      "Mobile-first PWA that installs like an app and works well on slow networks",
      "Shop by skin concern, bestsellers, new arrivals and money-saving bundles",
      "Two-minute skin quiz that builds a personal routine",
      "Checkout in naira or dollars with Paystack or Flutterwave: card, bank transfer, USSD and bank",
      "Customer accounts with order tracking, reorder, saved addresses, wishlist and referral rewards",
      "Admin dashboard with sales stats, order management, tracking numbers, stock alerts and push notifications",
      "Security-first backend: verified payments, abuse-proof promo codes and privacy-safe analytics",
    ],
    tech: ["Next.js", "Tailwind CSS", "Postgres", "Paystack", "Flutterwave", "Vercel"],
    cover: desktop(
      "melare",
      "cover.webp",
      "Melaré homepage with the headline “Skin, but rarer.” beside a blush-pink serum dropper",
    ),
    gallery: [
      desktop(
        "melare",
        "shot-2.webp",
        "Melaré shop-by-concern icons above the “Loved right now” bestsellers row",
      ),
      desktop(
        "melare",
        "shot-3.webp",
        "Melaré product page for Rare Glow Serum with naira price and add to bag",
      ),
      desktop(
        "melare",
        "shot-4.webp",
        "Melaré checkout with the order summary and a choice of Paystack or Flutterwave",
      ),
    ],
    mobile: mobile("melare", "Melaré homepage on a phone"),
    ogImage: "/images/projects/melare/og.jpg",
    featured: true,
    concept: true,
  },
  {
    slug: "perferm",
    scores: { performance: 77, accessibility: 100, bestPractices: 96, seo: 100 },
    title: "Perferm",
    category: "Fragrance E-Commerce",
    url: "https://perferm.vercel.app/",
    tagline:
      "An online perfume house for Arabian and niche luxury fragrances in Nigeria.",
    summary:
      "A luxury perfume store for ouds, attars and niche fragrances, built for shoppers across Nigeria. Editorial layouts, rich product photography and a calm, gallery-like way to shop.",
    metaDescription:
      "Perferm case study: a luxury e-commerce site for Arabian and niche perfumes in Nigeria, with scent-family browsing, editorial collections and a refined shop.",
    overview: [
      "Perferm sells rare ouds, attars, bakhoor and niche perfumes from the Gulf, Paris and Grasse, delivered across Nigeria. The site needed to feel like walking into a quiet perfume house, not a busy marketplace.",
      "The design pairs large editorial photography with light, elegant type. Collections such as Arabian, Oud, Niche, Attars and Gifts sit at the top level, so shoppers browse the way perfume lovers think. Trust signals, like authentic batch-coded stock, hand gift-wrapping and nationwide delivery, appear early and often.",
    ],
    features: [
      "Collection pages for Arabian, Oud, Niche, Attars and gift sets",
      "Shop page with search, sorting and filters by collection, gender and scent family",
      "“Find your scent family” browsing: woody, amber, floral, musk, gourmand, fresh and citrus",
      "Editorial “Oud edit” feature that tells the story behind the product",
      "Product cards with prices in Naira, bottle sizes and quick add-to-bag",
      "Wishlist, account login, customer reviews and newsletter sign-up",
    ],
    tech: ["Next.js", "Vercel"],
    cover: desktop(
      "perferm",
      "cover.webp",
      "Perferm homepage with the headline “the art of arabian luxury” beside a portrait and a perfume bottle",
    ),
    gallery: [
      desktop(
        "perferm",
        "shot-2.webp",
        "Perferm signature collections: Arabian, Oud, Niche and Attars",
      ),
      desktop(
        "perferm",
        "shot-3.webp",
        "Perferm “the oud edit” feature section on a dark background",
      ),
      desktop(
        "perferm",
        "shot-4.webp",
        "Perferm shop page with collection and scent-family filters",
      ),
    ],
    mobile: mobile("perferm", "Perferm homepage on a phone"),
    ogImage: "/images/projects/perferm/og.jpg",
    featured: true,
    concept: true,
  },
  {
    slug: "oats-collection",
    scores: { performance: 74, accessibility: 82, bestPractices: 93, seo: 100 },
    title: "OAT Collection",
    category: "Beauty Platform",
    url: "https://oats-collections.vercel.app/",
    tagline:
      "A calm, natural skincare store built around oat-based products.",
    summary:
      "An online skincare store for oat-based beauty products. Warm neutral tones, large serif type and soft product photography give it a quiet, premium feel.",
    metaDescription:
      "OAT Collection case study: a minimalist e-commerce site for oat-based skincare, with editorial layouts, a bestsellers showcase and a filterable product catalogue.",
    overview: [
      "OAT Collection is a skincare line built on oats: creams, serums, lip care and essential water. The site needed to look as gentle and natural as the products.",
      "The design uses a warm beige palette, oversized serif headlines and plenty of space. The homepage opens with the brand name set large across a product photo, followed by a photo mosaic and a bestsellers row. Shopping stays simple, with search, favourites and the cart one tap away on every page.",
    ],
    features: [
      "Editorial homepage with oversized type and a product photo mosaic",
      "Bestsellers showcase with clear prices and quick add-to-cart",
      "Product catalogue filtered by collection: skin, hair, bath and skin wellness",
      "Slide-out search, favourites list and cart",
      "Newsletter sign-up with a first-order discount",
    ],
    tech: ["Next.js", "Vercel"],
    cover: desktop(
      "oats-collection",
      "cover.webp",
      "OAT Collection homepage with the brand name in large serif type over a skincare product photo",
    ),
    gallery: [
      desktop(
        "oats-collection",
        "shot-2.webp",
        "OAT Collection product photo mosaic in warm neutral tones",
      ),
      desktop(
        "oats-collection",
        "shot-3.webp",
        "OAT Collection bestsellers row with oat cream, serum and lip mask",
      ),
      desktop(
        "oats-collection",
        "shot-4.webp",
        "OAT Collection cosmetics catalogue with collection filters",
      ),
    ],
    mobile: mobile("oats-collection", "OAT Collection homepage on a phone"),
    ogImage: "/images/projects/oats-collection/og.jpg",
    featured: true,
    concept: true,
  },
  {
    slug: "hours-collection",
    scores: { performance: 87, accessibility: 78, bestPractices: 96, seo: 100 },
    title: "Hours Collection",
    category: "Fashion E-Commerce",
    url: "https://hours-store.vercel.app/",
    tagline:
      "A modern streetwear store with fast browsing and a bold, friendly look.",
    summary:
      "An online streetwear store for hoodies, trousers, sweatshirts and more. Bright product photography, clear prices and a quick path from browsing to cart.",
    metaDescription:
      "Hours Collection case study: a streetwear e-commerce site built with Nuxt, with category browsing, product search and filters, ratings and a light and dark theme.",
    overview: [
      "Hours Collection sells everyday streetwear: hoodies, trousers, T-shirts, sweatshirts, footwear and accessories. The goal was a store that feels current and is easy to shop on any device.",
      "The homepage leads with a full-width campaign photo, then moves quickly into top sellers, categories and trending pieces. Product cards show stock status, discounts, ratings and tags at a glance, so shoppers can decide without opening every item.",
    ],
    features: [
      "Product cards with stock status, discounts, ratings, tags and quick view",
      "Shop by category, plus a full catalogue with search, filters, sorting and grid or list view",
      "Top-sales and trending sections on the homepage",
      "Customer accounts with sign-in",
      "Light and dark theme switch",
      "Brand story, customer reviews and newsletter sign-up",
    ],
    tech: ["Nuxt", "Vue", "Vercel"],
    cover: desktop(
      "hours-collection",
      "cover.webp",
      "Hours Collection homepage with the headline “Define Your Moment” over a streetwear campaign photo",
    ),
    gallery: [
      desktop(
        "hours-collection",
        "shot-2.webp",
        "Hours Collection top sales with jeans, a hoodie and chinos",
      ),
      desktop(
        "hours-collection",
        "shot-3.webp",
        "Hours Collection “Redefining Streetwear” brand story section",
      ),
    ],
    mobile: mobile("hours-collection", "Hours Collection homepage on a phone"),
    ogImage: "/images/projects/hours-collection/og.jpg",
    featured: true,
    concept: true,
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
