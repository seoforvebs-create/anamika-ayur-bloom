import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { MapPin, Phone, Mail } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Anamika Ayurvedics — Kanpur | " + PHONE_DISPLAY },
      { name: "description", content: "Get in touch with Anamika Ayurvedics, Kanpur. Address, WhatsApp, phone and enquiry form for herbal wellness orders." },
      { property: "og:title", content: "Contact Anamika Ayurvedics" },
      { property: "og:description", content: "Reach us for Ayurvedic product enquiries and orders." },
      { property: "og:url", content: "https://anamika-roots.lovable.app/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://anamika-roots.lovable.app/contact" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12">
        <h1 className="font-serif text-4xl text-primary">Contact Us</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex gap-3"><MapPin className="h-5 w-5 text-primary shrink-0" /> <p>B No 117/Q/455 C, Sharda Nagar,<br />Kanpur, Uttar Pradesh, 208025, India</p></div>
            <div className="flex gap-3"><Phone className="h-5 w-5 text-primary" /> <a href={`tel:${PHONE_TEL}`} className="hover:text-primary">{PHONE_DISPLAY}</a></div>
            <div className="flex gap-3"><Mail className="h-5 w-5 text-primary" /> <a href="mailto:care@anamikaayurvedics.com" className="hover:text-primary">care@anamikaayurvedics.com</a></div>
            <a href={whatsappUrl("Hello Anamika Ayurvedics, I have a question.")} target="_blank" rel="noopener" className="btn-primary inline-flex">Chat on WhatsApp</a>
            <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-border">
              <iframe title="Anamika Ayurvedics Location" src="https://www.google.com/maps?q=Sharda+Nagar,+Kanpur,+Uttar+Pradesh+208025&output=embed" className="h-full w-full" loading="lazy" />
            </div>
          </div>
          <form
            className="rounded-2xl border border-border bg-card p-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const msg = `Hello Anamika Ayurvedics,\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone")}\n\n${f.get("message")}`;
              window.open(whatsappUrl(msg), "_blank", "noopener");
            }}
          >
            <h2 className="font-serif text-2xl text-primary">Send an Enquiry</h2>
            <input name="name" required placeholder="Your Name" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input name="email" placeholder="Email" type="email" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input name="phone" required placeholder="Phone" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <textarea name="message" required placeholder="Message" rows={5} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <button type="submit" className="btn-primary w-full">Send via WhatsApp</button>
          </form>
        </div>
      </div>
    </Layout>
  ),
});
