import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Anamika Ayurvedics" },
      { name: "description", content: "Terms and conditions governing use of the Anamika Ayurvedics website and purchase of our herbal products." },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12 max-w-3xl">
        <h1 className="font-serif text-4xl text-primary">Terms & Conditions</h1>
        <p className="mt-4 text-foreground/80">Welcome to Anamika Ayurvedics. By accessing or using our website and purchasing our products, you agree to be bound by these Terms and Conditions. Please read them carefully before placing an order.</p>

        <Section title="Acceptance of Terms">
          <p>By using this website, you confirm that you are at least 18 years of age or accessing the site under the supervision of a parent or legal guardian. Continued use of the site constitutes your acceptance of these terms.</p>
        </Section>

        <Section title="Products & Information">
          <ul>
            <li>All Ayurvedic products displayed on the website are traditional herbal formulations and are intended for general wellness support</li>
            <li>Product images, descriptions, and packaging are for illustration purposes; actual products may vary slightly</li>
            <li>Anamika Ayurvedics reserves the right to modify product offerings, prices, and descriptions without prior notice</li>
            <li>Our products are not intended to diagnose, treat, cure, or prevent any disease. Please consult a qualified Ayurvedic practitioner or physician before use, especially if pregnant, nursing, or under medication</li>
          </ul>
        </Section>

        <Section title="Orders & Payments">
          <ul>
            <li>Orders can be placed via our website or through WhatsApp/phone</li>
            <li>We accept payments through UPI, debit/credit cards, net banking, and Cash on Delivery (where applicable)</li>
            <li>Prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise</li>
            <li>We reserve the right to cancel or refuse any order due to stock unavailability, pricing errors, or suspected fraudulent activity</li>
          </ul>
        </Section>

        <Section title="Shipping & Delivery">
          <ul>
            <li>Orders are typically processed within 1-2 business days and delivered within 3-7 business days across India</li>
            <li>Delivery timelines may vary based on location, courier partner, and unforeseen circumstances</li>
            <li>Shipping charges (if any) will be displayed at checkout</li>
            <li>Anamika Ayurvedics is not responsible for delays caused by third-party logistics partners or force majeure events</li>
          </ul>
        </Section>

        <Section title="Returns & Refunds">
          <p>All returns, exchanges, and refunds are governed by our Return & Refund Policy. Please review it for complete details on eligibility, process, and timelines.</p>
        </Section>

        <Section title="Intellectual Property">
          <p>All content on this website — including logos, text, images, product designs, and branding — is the exclusive property of Anamika Ayurvedics and is protected under Indian intellectual property laws. Any unauthorized reproduction, distribution, or commercial use is strictly prohibited.</p>
        </Section>

        <Section title="User Responsibilities">
          <ul>
            <li>Provide accurate and complete information during order placement</li>
            <li>Use our products as per the recommended usage instructions</li>
            <li>Not use the website for any unlawful or fraudulent activities</li>
            <li>Not attempt to hack, disrupt, or damage the website in any manner</li>
          </ul>
        </Section>

        <Section title="Limitation of Liability">
          <p>Anamika Ayurvedics shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our products or website. Our liability is limited to the value of the specific product purchased.</p>
        </Section>

        <Section title="Governing Law & Jurisdiction">
          <p>These Terms and Conditions are governed by the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Kanpur, Uttar Pradesh.</p>
        </Section>

        <Section title="Changes to Terms">
          <p>Anamika Ayurvedics reserves the right to modify these Terms and Conditions at any time. Updated versions will be posted on this page with a revised "Last Updated" date. Continued use of the website constitutes acceptance of the revised terms.</p>
        </Section>

        <Section title="Contact Us">
          <p>For any questions regarding these Terms and Conditions:</p>
          <p>
            <strong>Anamika Ayurvedics</strong><br />
            B No 117/Q/455 C, Sharda Nagar, Kanpur, Uttar Pradesh, 208025, India<br />
            Phone: <a href={`tel:${PHONE_TEL}`} className="text-primary">{PHONE_DISPLAY}</a><br />
            Email: <a href="mailto:care@anamikaayurvedics.com" className="text-primary">care@anamikaayurvedics.com</a>
          </p>
        </Section>
      </div>
    </Layout>
  ),
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl text-primary">{title}</h2>
      <div className="mt-3 space-y-3 text-foreground/80 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:underline">{children}</div>
    </section>
  );
}
