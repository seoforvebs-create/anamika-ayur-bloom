import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Anamika Ayurvedics" },
      { name: "description", content: "How Anamika Ayurvedics collects, uses and protects your personal information in line with India's DPDP Act." },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12 max-w-3xl prose-anamika">
        <h1 className="font-serif text-4xl text-primary">Privacy Policy</h1>
        <p className="mt-4 text-foreground/80">
          Anamika Ayurvedics ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or purchase our Ayurvedic products.
        </p>

        <Section title="Information We Collect">
          <p>We collect personal and non-personal information to process orders and improve your shopping experience:</p>
          <ul>
            <li>Personal details: name, phone number, email address, shipping/billing address</li>
            <li>Order information: products purchased, order history, payment details (processed securely; we do not store card details)</li>
            <li>Technical data: IP address, browser type, device information, cookies</li>
            <li>Communication data: messages sent via WhatsApp, contact form, or email for order support</li>
          </ul>
        </Section>

        <Section title="How We Use Your Information">
          <p>Your data is used to fulfil orders, provide customer support, and improve our services.</p>
          <ul>
            <li>Processing and delivering your orders (including via WhatsApp for order confirmation)</li>
            <li>Responding to queries and providing customer care support</li>
            <li>Sending order updates, invoices, and shipping notifications</li>
            <li>Improving website functionality and product offerings based on usage patterns</li>
            <li>Sending promotional offers and newsletters, only if you have opted in</li>
          </ul>
        </Section>

        <Section title="Data Sharing and Disclosure">
          <p>We do not sell or rent your personal information to third parties. We only share data with:</p>
          <ul>
            <li>Logistics and courier partners, to deliver your orders</li>
            <li>Payment gateway providers, to process transactions securely</li>
            <li>Legal authorities, if required under Indian law or a valid legal request</li>
          </ul>
        </Section>

        <Section title="Cookies and Tracking">
          <p>Our website uses cookies to enhance browsing experience, remember cart items, and analyze site traffic. You can disable cookies through your browser settings, though this may affect certain website features.</p>
        </Section>

        <Section title="Data Security">
          <p>We implement reasonable security practices including encrypted payment gateways and restricted access to personal data, in line with India's IT Act and DPDP Act requirements, to protect your information from unauthorized access, misuse, or disclosure.</p>
        </Section>

        <Section title="Your Rights">
          <p>Under the Digital Personal Data Protection (DPDP) Act, you have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction or updating of inaccurate data</li>
            <li>Withdraw consent for marketing communications at any time</li>
            <li>Request deletion of your personal data, subject to legal record-keeping requirements</li>
            <li>File a grievance regarding data handling with our Grievance Officer</li>
          </ul>
        </Section>

        <Section title="Data Retention">
          <p>We retain your personal information only as long as necessary to fulfil orders, comply with legal, accounting, or reporting requirements, and resolve disputes.</p>
        </Section>

        <Section title="Third-Party Links">
          <p>Our website may contain links to third-party sites. We are not responsible for the privacy practices or content of these external websites.</p>
        </Section>

        <Section title="Changes to This Policy">
          <p>We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Updates will be posted on this page with a revised "Last Updated" date.</p>
        </Section>

        <Section title="Contact Information">
          <p>If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:</p>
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
