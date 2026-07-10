import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
export const Route = createFileRoute("/checkout")({
  ssr: false,
  head: () => ({ meta: [{ title: "Checkout | Anamika Ayurvedics" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: () => (
    <Layout><div className="container-x py-16">
      <h1 className="font-serif text-3xl text-primary">Checkout</h1>
      <p className="mt-2 text-muted-foreground">Add items to your cart to proceed.</p>
    </div></Layout>
  ),
});
