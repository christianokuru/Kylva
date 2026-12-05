<script setup>
import "vue-sonner/style.css";
import { Toaster } from "@/components/ui/sonner";
import { brandProfiles, founderLinkedIn, googleBusiness } from "~/data/social";

/* ---------------------
   Global SEO defaults
---------------------- */
useSeoMeta({
  titleTemplate: "%s | Kylva",
  ogSiteName: "Kylva",
  ogType: "website",
  ogImage: "https://kylva.com/og-image.png",
  twitterImage: "https://kylva.com/og-image.png",
  twitterCard: "summary_large_image",
});

const route = useRoute();
const config = useRuntimeConfig();
// Business email from settings; left out of structured data until it's set.
const contactEmail = config.public.contactEmail || undefined;

/* ---------------------
   Canonical + HTML attrs
---------------------- */
useHead({
  htmlAttrs: { lang: "en" },
  link: [
    {
      rel: "canonical",
      href: () => `https://kylva.com${route.path}`,
    },
  ],
});

/* ---------------------
   Schema.org
---------------------- */
useSchemaOrg([
  // Organization Schema
  {
    "@type": "Organization",
    "@id": "https://kylva.com/#organization",
    name: "Kylva",
    alternateName: ["Kylva E-commerce Studio", "Kylva Studio"],
    url: "https://kylva.com",
    // Google needs a raster logo (PNG/JPG/WebP), not SVG
    logo: {
      "@type": "ImageObject",
      url: "https://kylva.com/kylva-logo.png",
      width: 784,
      height: 311,
    },
    sameAs: brandProfiles,
    email: contactEmail,
    founder: {
      "@type": "Person",
      name: "Christian Okuru",
      sameAs: [founderLinkedIn],
    },
    description:
      "E-commerce studio building custom online stores for fashion and beauty brands, with no monthly platform fees.",
    areaServed: "Worldwide",
    knowsAbout: [
      "Luxury E-commerce Development",
      "Fashion Brand Web Design",
      "Beauty Platform Development",
      "Brand Experience Design",
    ],
  },
  // WebSite Schema
  {
    "@type": "WebSite",
    "@id": "https://kylva.com/#website",
    name: "Kylva",
    url: "https://kylva.com",
    publisher: { "@id": "https://kylva.com/#organization" },
    inLanguage: "en-US",
  },
  // LocalBusiness Schema (ProfessionalService for credibility)
  {
    "@type": "ProfessionalService",
    "@id": "https://kylva.com/#localbusiness",
    name: "Kylva",
    image: "https://kylva.com/og-image.png",
    logo: "https://kylva.com/kylva-logo.png",
    url: "https://kylva.com",
    hasMap: googleBusiness.maps,
    sameAs: brandProfiles,
    parentOrganization: { "@id": "https://kylva.com/#organization" },
    email: contactEmail,
    priceRange: "$500 - $2,500+",
    description:
      "Custom online stores for fashion and beauty brands: fast, mobile-first and fully owned by you.",
    areaServed: "Worldwide",
  },
]);

/* --------------------------------
   Google Analytics 4 (Nuxt 4 safe)
--------------------------------- */

onMounted(() => {
  if (!config.public.gaId) return;

  // Prevent duplicate injection
  if (window.gtag) return;

  // Load GA library
  const gtagScript = document.createElement("script");
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${config.public.gaId}`;
  gtagScript.async = true;
  document.head.appendChild(gtagScript);

  // Init GA
  const inlineScript = document.createElement("script");
  inlineScript.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', '${config.public.gaId}', {
      send_page_view: false
    });
  `;
  document.head.appendChild(inlineScript);
});

// Track SPA route changes
watch(
  () => route.fullPath,
  () => {
    if (!window.gtag) return;
    window.gtag("event", "page_view", {
      page_path: route.fullPath,
    });
  },
);
</script>

<template>
  <div>
    <NuxtPwaManifest />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Toaster
      position="bottom-right"
      duration="4000"
      :close-button="true"
      :toast-options="{
        class: 'border-0 shadow-sm',
        classes: {
          toast: 'border border-border text-foreground',
          success: 'bg-green-50 border-green-200 text-green-900',
          error: 'bg-red-50 border-red-200 text-red-900',
          title: 'text-sm font-medium',
          description: 'text-xs opacity-80',
          actionButton:
            'bg-primary text-primary-foreground hover:opacity-80 text-xs',
          cancelButton: 'text-muted-foreground hover:text-foreground text-xs',
        },
      }"
    />
  </div>
</template>
