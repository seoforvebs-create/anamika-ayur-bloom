import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/Home";

const CANONICAL = "https://anamika-roots.lovable.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anamika Ayurvedics — Trusted Ayurvedic Medicine & Herbal Wellness | Kanpur" },
      { name: "description", content: "Shop authentic Ayurvedic churnas, oils, tonics and rejuvenators from Anamika Ayurvedics, Kanpur. Traditional herbal remedies crafted for everyday wellness." },
      { property: "og:title", content: "Anamika Ayurvedics — Trusted Ayurvedic Medicine & Herbal Wellness | Kanpur" },
      { property: "og:description", content: "Shop authentic Ayurvedic churnas, oils, tonics and rejuvenators from Anamika Ayurvedics, Kanpur. Traditional herbal remedies crafted for everyday wellness." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Anamika Ayurvedics",
        url: CANONICAL,
        telephone: "+91 7408146524",
        address: {
          "@type": "PostalAddress",
          streetAddress: "B No 117/Q/455 C, Sharda Nagar",
          addressLocality: "Kanpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "208025",
          addressCountry: "IN",
        },
      }),
    }],
  }),
  component: Home,
});
