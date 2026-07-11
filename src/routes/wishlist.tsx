import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useWishlist } from "@/store/useWishlist";
import { useHydrated } from "@/hooks/useHydrated";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/wishlist")({
  ssr: false,
  head: () => ({ meta: [{ title: "Your Wishlist | Anamika Ayurvedics" }, { name: "robots", content: "noindex, nofollow" }, { name: "description", content: "Products you've saved for later at Anamika Ayurvedics." }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const hydrated = useHydrated();
  const slugs = useWishlist((s) => s.items);
  const rows = slugs.map(s => products.find(p => p.slug === s)).filter(Boolean) as typeof products;

  if (!hydrated) return <Layout><div className="container-x py-16">Loading…</div></Layout>;

  return (
    <Layout>
      <div className="container-x py-10">
        <h1 className="font-serif text-3xl text-primary">Your Wishlist</h1>
        {rows.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center">
            <p className="text-muted-foreground">Your wishlist is empty.</p>
            <Link to="/shop" className="btn-primary mt-6 inline-flex">Browse Products</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {rows.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        )}
      </div>
    </Layout>
  );
}
