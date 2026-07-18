import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";

export const Route = createFileRoute("/return-policy")({
  head: () => ({
    meta: [
      { title: "Return & Refund Policy | Anamika Ayurvedics" },
      { name: "description", content: "Return, refund and exchange terms for Anamika Ayurvedics — returns accepted within 48 hours for damaged, defective or wrong items." },
    ],
    links: [{ rel: "canonical", href: "/return-policy" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12 max-w-3xl">
        <h1 className="font-serif text-4xl text-primary">Return & Refund Policy</h1>
        <p className="mt-4 text-foreground/80">At Anamika Ayurvedics, customer satisfaction is our priority. This policy outlines the terms under which returns, exchanges, and refunds are processed.</p>

        <Section title="Return Eligibility">
          <p>Since our products are Ayurvedic health and wellness items (consumables), returns are accepted only under specific conditions:</p>
          <ul>
            <li>Returns are accepted within 48 hours of delivery, only for damaged, defective, or wrong items received</li>
            <li>The product must be unopened, unused, and in its original sealed packaging with all labels intact</li>
            <li>Opened, used, or partially consumed products cannot be returned due to hygiene and safety reasons (as these are consumable health products)</li>
            <li>Original invoice or order confirmation must be provided as proof of purchase</li>
          </ul>
        </Section>

        <Section title="Non-Returnable Items">
          <p>The following items are not eligible for return or refund:</p>
          <ul>
            <li>Products with broken seals or tampered packaging</li>
            <li>Items purchased during clearance/final sale</li>
            <li>Perishable or expiry-sensitive Ayurvedic products once opened</li>
            <li>Products damaged due to customer mishandling after delivery</li>
          </ul>
        </Section>

        <Section title="How to Initiate a Return">
          <ul>
            <li>Contact us within 48 hours of delivery via phone or email with your order number and issue details</li>
            <li>Share clear photos/video of the damaged, defective, or incorrect product received</li>
            <li>Our team will verify the claim and approve or reject the return request within 2-3 business days</li>
            <li>If approved, we will arrange a reverse pickup or request you to ship the item back</li>
          </ul>
        </Section>

        <Section title="Refunds">
          <p>Once the returned product is received and inspected, refunds are processed as follows:</p>
          <ul>
            <li>Approved refunds are credited to the original payment method within 7-10 business days</li>
            <li>For Cash on Delivery orders, refunds are issued via bank transfer or UPI after providing account details</li>
            <li>Return shipping costs are borne by the customer unless the product was defective, damaged, or incorrect at the time of delivery</li>
            <li>Partial refunds may apply if the returned product shows signs of use beyond inspection purposes</li>
          </ul>
        </Section>

        <Section title="Exchange Policy">
          <p>If you receive a damaged, defective, or wrong product, we offer a free replacement instead of a refund, subject to stock availability. Exchange requests must be raised within 48 hours of delivery.</p>
        </Section>

        <Section title="Order Cancellation">
          <p>Orders can be cancelled before dispatch by contacting us immediately via phone or WhatsApp. Once an order is shipped, it cannot be cancelled, but the standard return process will apply upon delivery.</p>
        </Section>

        <Section title="Contact for Returns">
          <p>For any return, refund, or exchange queries, please reach out to us:</p>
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
