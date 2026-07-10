import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

const faqs = [
  { q: "Are your products 100% Ayurvedic?", a: "Yes, every Anamika product is prepared using classical Ayurvedic methods and herbal ingredients." },
  { q: "How long does shipping take?", a: "Orders within India typically ship in 3-6 business days." },
  { q: "Do you offer returns?", a: "Yes, unopened items can be returned within 30 days of delivery." },
  { q: "Are your products safe for daily use?", a: "Our formulations follow classical dosages; for medical conditions, consult a qualified Ayurvedic practitioner." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Anamika Ayurvedics" },
      { name: "description", content: "Answers to common questions about Anamika Ayurvedics products, shipping and returns." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12 max-w-3xl">
        <h1 className="font-serif text-4xl text-primary">Frequently Asked Questions</h1>
        <div className="mt-8 space-y-3">
          {faqs.map(f => (
            <details key={f.q} className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Layout>
  ),
});
