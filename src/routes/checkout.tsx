import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useCart } from "@/store/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { products } from "@/data/products";
import { cartEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/checkout")({
  ssr: false,
  head: () => ({ meta: [{ title: "Checkout | Anamika Ayurvedics" }, { name: "robots", content: "noindex, nofollow" }, { name: "description", content: "Complete your Anamika Ayurvedics order." }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const rows = items.map(i => {
    const p = products.find(x => x.slug === i.slug);
    return p ? { name: p.name, slug: p.slug, price: p.price, qty: i.qty } : null;
  }).filter(Boolean) as { name: string; slug: string; price: number; qty: number }[];
  const subtotal = rows.reduce((s, r) => s + r.price * r.qty, 0);

  if (!hydrated) return <Layout><div className="container-x py-16">Loading…</div></Layout>;
  if (rows.length === 0) return <Layout><div className="container-x py-16 text-center"><h1 className="font-serif text-3xl text-primary">Checkout</h1><p className="mt-2 text-muted-foreground">Add items to your cart to proceed.</p></div></Layout>;

  return (
    <Layout>
      <div className="container-x py-10">
        <h1 className="font-serif text-3xl text-primary">Checkout</h1>
        <form
          className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const msg = `Hello Anamika Ayurvedics, I'd like to place this order:\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nAddress: ${f.get("address")}, ${f.get("city")} ${f.get("pin")}\n\n${cartEnquiryMessage(rows).split("\n\n").slice(1).join("\n\n")}`;
            window.open(whatsappUrl(msg), "_blank", "noopener");
          }}
        >
          <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
            <h2 className="font-serif text-xl">Delivery Details</h2>
            <input name="name" required placeholder="Full name" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <input name="phone" required placeholder="Phone / WhatsApp" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <textarea name="address" required placeholder="Address" rows={3} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input name="city" required placeholder="City" className="rounded-lg border border-border bg-background px-3 py-2 text-sm" />
              <input name="pin" required placeholder="PIN code" className="rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            </div>
            <button type="submit" className="btn-primary w-full">Place Order via WhatsApp</button>
          </div>
          <aside className="h-max rounded-2xl border border-border bg-card p-5">
            <h2 className="font-serif text-xl">Summary</h2>
            {rows.map(r => <div key={r.slug} className="mt-2 flex justify-between text-sm"><span className="truncate pr-2">{r.name} × {r.qty}</span><span>₹{r.price * r.qty}</span></div>)}
            <div className="mt-3 border-t border-border pt-3 flex justify-between font-bold"><span>Total</span><span>₹{subtotal}</span></div>
          </aside>
        </form>
      </div>
    </Layout>
  );
}
