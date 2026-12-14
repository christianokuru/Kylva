// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./app/data/projects";
import { solutions } from "./app/data/solutions";
import { articles } from "./app/data/articles";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxtjs/color-mode",

    "@nuxtjs/seo",
    "@vite-pwa/nuxt",
  ],

  // PWA: installable app + offline caching of the app shell and images
  pwa: {
    registerType: "autoUpdate",
    manifest: {
      name: "Kylva E-commerce Studio",
      short_name: "Kylva",
      description:
        "Custom online stores for fashion and beauty brands, with no monthly platform fees.",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#F5F2EC",
      theme_color: "#D4AF37",
      icons: [
        { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        {
          src: "/icons/icon-maskable-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    workbox: {
      // Pages are server-rendered, so always fetch them fresh
      navigateFallback: null,
      // Precache only styles and fonts; scripts are cached as pages use them
      // (saves visitors' mobile data on the first visit)
      globPatterns: ["**/*.{css,woff2}"],
      runtimeCaching: [
        {
          urlPattern: ({ url }) => url.pathname.startsWith("/_nuxt/"),
          handler: "CacheFirst",
          options: {
            cacheName: "app-scripts",
            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
          },
        },
        {
          urlPattern: ({ request }) => request.destination === "image",
          handler: "CacheFirst",
          options: {
            cacheName: "images",
            expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
          },
        },
        {
          urlPattern: ({ request }) => request.mode === "navigate",
          handler: "NetworkFirst",
          options: { cacheName: "pages", networkTimeoutSeconds: 4 },
        },
      ],
    },
    client: { installPrompt: false },
  },
  // Fonts are self-hosted by @nuxt/fonts (no request to Google)
  fonts: {
    // Latin only: the site is in English, so skip Cyrillic/Vietnamese etc.
    defaults: { subsets: ["latin"] },
    families: [
      { name: "Inter", provider: "google", weights: [300, 400, 500, 600] },
      {
        name: "Cormorant Garamond",
        provider: "google",
        weights: [300, 400, 500, 600, 700],
        styles: ["normal", "italic"],
      },
    ],
  },
  // Images: <NuxtImg> everywhere. On Vercel this uses Vercel's image optimizer
  // (resized per screen, served as AVIF/WebP when the browser supports it); locally it uses IPX.
  // The Vercel optimizer only resizes to these widths, so they cover 1x and 2x screens.
  image: {
    quality: 75,
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
      "3xl": 1920,
      "4xl": 2560,
    },
  },
  // Serve pre-compressed (gzip/brotli) static files
  nitro: {
    compressPublicAssets: true,
    // Keep optimized images cached for 30 days (fewer Vercel image transformations)
    vercel: { config: { images: { minimumCacheTTL: 60 * 60 * 24 * 30 } } },
  },
  css: ["./app/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },

  // Color Mode Configuration
  colorMode: {
    classSuffix: "",
    fallback: "light",
    preference: "light",
  },

  // SEO Configuration
  site: {
    url: "https://kylva.com",
    name: "Kylva",
    description:
      "Custom online stores for fashion and beauty brands: fast, mobile-first and fully yours, with no monthly platform fees.",
    defaultLocale: "en",
  },

  // App Configuration
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: {
        lang: "en",
      },
      link: [
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "icon", type: "image/png", href: "/icons/favicon-48.png" },
        { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      ],
      meta: [
        { name: "theme-color", content: "#D4AF37" },
        { name: "msapplication-TileColor", content: "#D4AF37" },
        { name: "apple-mobile-web-app-title", content: "Kylva" },
        { name: "mobile-web-app-capable", content: "yes" },
      ],
    },
  },

  // Robots Configuration (served as /robots.txt by @nuxtjs/seo)
  robots: {
    groups: [
      {
        userAgent: ["MJ12bot", "DotBot", "SemrushBot", "AhrefsBot"],
        disallow: ["/"],
      },
    ],
  },

  // Sitemap Configuration (pages are picked up automatically)
  sitemap: {
    exclude: ["/thank-you"],
    // Project pages come from app/data/projects.ts
    urls: [
      ...projects.map((project) => ({
        loc: `/projects/${project.slug}`,
        images: [project.cover, ...project.gallery].map((image) => ({
          loc: image.src,
        })),
      })),
      ...solutions.map((s) => ({ loc: `/solutions/${s.slug}` })),
      ...articles.map((a) => ({ loc: `/blog/${a.slug}`, lastmod: a.published })),
    ],
  },

  // SEO Meta Tags
  seo: {
    meta: {
      description:
        "Custom online stores for fashion and beauty brands. Fast, mobile-first, built from scratch and fully yours, with no monthly platform fees.",
      author: "Kylva",
      ogImage: "https://kylva.com/og-image.png",
      twitterCard: "summary_large_image",
    },
  },

  // Link Checker (disable broken link warnings in dev)
  linkChecker: {
    enabled: false,
  },

  // OG Image: a static image (/og-image.png) is used, so the generator is off
  ogImage: {
    enabled: false,
  },

  runtimeConfig: {
    // Private keys (only available on server-side)
    resendApiKey: process.env.RESEND_API_KEY,
    fromEmail: process.env.FROM_EMAIL,
    contactReceiverEmail: process.env.CONTACT_RECEIVER_EMAIL,

    // Public keys (exposed to client-side)
    public: {
      // appName: process.env.NUXT_PUBLIC_APP_NAME,
      // appUrl: process.env.NUXT_PUBLIC_APP_URL,
      // appDescription: process.env.NUXT_PUBLIC_APP_DESCRIPTION,
      // paystackPublicKey: process.env.NUXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      gaId: process.env.NUXT_PUBLIC_GA_ID || "", // Google Analytics 4 ID
      // Business email shown on the site (e.g. hello@kylva.com). Hidden while empty.
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || "",
      // WhatsApp number with country code, digits only (e.g. 2348012345678). Hidden while empty.
      whatsapp: process.env.NUXT_PUBLIC_WHATSAPP || "",
    },
  },
});
