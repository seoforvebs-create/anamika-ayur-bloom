import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { MapPin, Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Anamika Ayurvedics — Kanpur | +91 8045479148" },
      { name: "description", content: "Get in touch with Anamika Ayurvedics. Address, phone and enquiry form." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12">
        <h1 className="font-serif text-4xl text-primary">Contact Us</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex gap-3"><MapPin className="h-5 w-5 text-primary" /> <p>B No 117/Q/455 C, Sharda Nagar,<br />Kanpur, Uttar Pradesh, 208025, India</p></div>
            <div className="flex gap-3"><Phone className="h-5 w-5 text-primary" /> <a href="tel:+918045479148" className="hover:text-primary">+91 8045479148</a></div>
            <div className="flex gap-3"><Mail className="h-5 w-5 text-primary" /> <a href="mailto:care@anamikaayurvedics.com" className="hover:text-primary">care@anamikaayurvedics.com</a></div>
            <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-border">
              <iframe title="Anamika Ayurvedics Location" src="https://www.google.com/maps?q=Sharda+Nagar,+Kanpur,+Uttar+Pradesh+208025&output=embed" className="h-full w-full" loading="lazy" />
            </div>
          </div>
          <form className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-serif text-2xl text-primary">Send an Enquiry</h2>
            <input placeholder="Your Name" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input placeholder="Email" type="email" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input placeholder="Phone" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <textarea placeholder="Message" rows={5} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <button type="button" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </Layout>
  ),
});
