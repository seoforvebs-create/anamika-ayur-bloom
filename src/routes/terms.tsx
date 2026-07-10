import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions | Anamika Ayurvedics" }, { name: "description", content: "Terms and conditions for shopping at Anamika Ayurvedics." }], links: [{ rel: "canonical", href: "/terms" }] }),
  component: () => (
    <Layout><div className="container-x py-12 max-w-3xl">
      <h1 className="font-serif text-4xl text-primary">Terms & Conditions</h1>
      <p className="mt-4 text-foreground/80">By using this website you agree to purchase Anamika Ayurvedics products for personal use, in accordance with the dosages and usage instructions provided. Product images are indicative; actual packaging may vary.</p>
    </div></Layout>
  ),
});
