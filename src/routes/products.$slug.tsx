import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "./shop";
import { getProduct, products } from "@/data/products";
import { Heart, MessageCircle, Star, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/store/useWishlist";
import { useCart } from "@/store/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { productEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData;
    return {
      meta: [
        { title: `${p.name} — ${p.category} | Anamika Ayurvedics` },
        { name: "description", content: `${p.short}. ${p.description.slice(0, 130)}` },
        { property: "og:title", content: p.name },
        { property: "og:description", content: p.short },
        { property: "og:image", content: p.image },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/products/${p.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            image: p.image,
            brand: { "@type": "Brand", name: "Anamika Ayurvedics" },
            category: p.category,
            sku: p.slug,
            aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
            offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock", url: `/products/${p.slug}` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: `What are the benefits of ${p.name}?`,
                acceptedAnswer: { "@type": "Answer", text: p.description },
              },
              {
                "@type": "Question",
                name: `How to use ${p.name}?`,
                acceptedAnswer: { "@type": "Answer", text: p.usage },
              },
              {
                "@type": "Question",
                name: `What are the ingredients in ${p.name}?`,
                acceptedAnswer: { "@type": "Answer", text: p.ingredients },
              },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <Layout><div className="container-x py-20 text-center"><h1 className="font-serif text-3xl">Product not found</h1><Link to="/shop" className="btn-primary mt-4">Back to shop</Link></div></Layout>
  ),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const related = products.filter(x => x.categorySlug === p.categorySlug && x.slug !== p.slug).slice(0, 4);
  const [qty, setQty] = useState(1);
  const toggle = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.items.includes(p.slug));
  const addCart = useCart((s) => s.add);
  const hydrated = useHydrated();

  const onOrder = () => {
    addCart(p.slug, qty);
    window.open(whatsappUrl(productEnquiryMessage(p, qty)), "_blank", "noopener");
  };

  return (
    <Layout>
      <div className="container-x py-8">
        <Breadcrumbs items={[{label:"Shop",to:"/shop"},{label:p.category,to:`/category/${p.categorySlug}`},{label:p.name}]} />
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-cream p-8">
            <img src={p.image} alt={p.name} className="mx-auto h-96 object-contain" />
          </div>
          <div>
            <h1 className="font-serif text-3xl text-primary">{p.name}</h1>
            <div className="mt-2 flex items-center gap-2 text-secondary">
              {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
              <span className="text-xs text-muted-foreground">({p.reviews} reviews)</span>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold">₹{p.price}</span>
              <span className="text-muted-foreground line-through">₹{p.mrp}</span>
              <span className="rounded bg-destructive px-2 py-0.5 text-xs font-bold text-destructive-foreground">{off}% OFF</span>
            </div>
            <p className="mt-4 text-sm text-foreground/80">{p.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-lg border border-border">
                <button aria-label="Decrease" onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2">−</button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button aria-label="Increase" onClick={() => setQty(q => q + 1)} className="px-3 py-2">+</button>
              </div>
              <button onClick={onOrder} className="btn-primary flex-1"><MessageCircle className="h-4 w-4" /> Order on WhatsApp</button>
              <button onClick={() => toggle(p.slug)} aria-label="Wishlist" className="btn-secondary">
                <Heart className={`h-4 w-4 ${hydrated && wished ? "fill-current text-destructive" : ""}`} />
              </button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-2 rounded-lg bg-mint p-2"><Truck className="h-4 w-4 text-primary" /> Free shipping</div>
              <div className="flex items-center gap-2 rounded-lg bg-pale-yellow p-2"><ShieldCheck className="h-4 w-4 text-primary" /> Authentic</div>
              <div className="flex items-center gap-2 rounded-lg bg-blush p-2"><RefreshCw className="h-4 w-4 text-primary" /> 30-day return</div>
            </div>
            <div className="mt-8 space-y-4">
              <div><h3 className="font-semibold">Ingredients</h3><p className="text-sm text-muted-foreground">{p.ingredients}</p></div>
              <div><h3 className="font-semibold">How to Use</h3><p className="text-sm text-muted-foreground">{p.usage}</p></div>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif text-2xl text-primary">Related Products</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {related.map(r => <ProductCard key={r.slug} p={r} />)}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
