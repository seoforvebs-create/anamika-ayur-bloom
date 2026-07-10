import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
export const Route = createFileRoute("/return-policy")({
  head: () => ({ meta: [{ title: "Return Policy | Anamika Ayurvedics" }, { name: "description", content: "30-day easy return policy at Anamika Ayurvedics." }], links: [{ rel: "canonical", href: "/return-policy" }] }),
  component: () => (
    <Layout><div className="container-x py-12 max-w-3xl">
      <h1 className="font-serif text-4xl text-primary">Return Policy</h1>
      <p className="mt-4 text-foreground/80">Unopened products can be returned within 30 days of delivery for a full refund. Please contact us at +91 8045479148 to initiate a return.</p>
    </div></Layout>
  ),
});
