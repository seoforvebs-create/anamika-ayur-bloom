import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
export const Route = createFileRoute("/cart")({
  ssr: false,
  head: () => ({ meta: [{ title: "Your Cart | Anamika Ayurvedics" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: () => (
    <Layout><div className="container-x py-16 text-center">
      <h1 className="font-serif text-3xl text-primary">Your Cart</h1>
      <p className="mt-2 text-muted-foreground">Your cart is empty.</p>
      <Link to="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
    </div></Layout>
  ),
});
