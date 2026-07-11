import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useCart } from "@/store/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { products } from "@/data/products";
import { cartEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { Trash2, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/cart")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Your Cart | Anamika Ayurvedics" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Review items in your Anamika Ayurvedics cart before checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  const rows = items
    .map((i) => {
      const p = products.find((x) => x.slug === i.slug);
      return p ? { ...p, qty: i.qty } : null;
    })
    .filter(Boolean) as Array<(typeof products)[number] & { qty: number }>;

  const subtotal = rows.reduce((s, r) => s + r.price * r.qty, 0);

  if (!hydrated) return <Layout><div className="container-x py-16 text-center">Loading…</div></Layout>;

  return (
    <Layout>
      <div className="container-x py-10">
        <h1 className="font-serif text-3xl text-primary">Your Cart</h1>
        {rows.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link to="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_320px]">
            <div className="space-y-3">
              {rows.map((r) => (
                <div key={r.slug} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3">
                  <img src={r.image} alt={r.name} className="h-20 w-20 rounded-lg bg-cream object-contain p-1" />
                  <div className="min-w-0 flex-1">
                    <Link to="/products/$slug" params={{ slug: r.slug }} className="line-clamp-2 text-sm font-semibold hover:text-primary">{r.name}</Link>
                    <div className="mt-1 text-sm text-muted-foreground">₹{r.price} × {r.qty} = <span className="font-bold text-foreground">₹{r.price * r.qty}</span></div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center rounded-lg border border-border">
                        <button aria-label="Decrease" onClick={() => setQty(r.slug, r.qty - 1)} className="px-2">−</button>
                        <span className="w-8 text-center text-sm">{r.qty}</span>
                        <button aria-label="Increase" onClick={() => setQty(r.slug, r.qty + 1)} className="px-2">+</button>
                      </div>
                      <button aria-label="Remove" onClick={() => remove(r.slug)} className="text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={clear} className="text-xs text-muted-foreground underline">Clear cart</button>
            </div>
            <aside className="h-max rounded-2xl border border-border bg-card p-5">
              <h2 className="font-serif text-xl">Order Summary</h2>
              <div className="mt-3 flex justify-between text-sm"><span>Subtotal</span><span className="font-semibold">₹{subtotal}</span></div>
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>Shipping</span><span>Calculated on WhatsApp</span></div>
              <a href={whatsappUrl(cartEnquiryMessage(rows.map((r) => ({ name: r.name, slug: r.slug, price: r.price, qty: r.qty }))))} target="_blank" rel="noopener" className="btn-primary mt-5 w-full">
                <MessageCircle className="h-4 w-4" /> Checkout on WhatsApp
              </a>
              <Link to="/checkout" className="btn-secondary mt-2 w-full">Address Checkout</Link>
            </aside>
          </div>
        )}
      </div>
    </Layout>
  );
}
