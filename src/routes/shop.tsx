import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import { useState } from "react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Ayurvedic Products | Anamika Ayurvedics" },
      { name: "description", content: "Browse the complete range of Anamika Ayurvedic churnas, oils, tonics, rejuvenators and skin care." },
      { property: "og:title", content: "Shop All Ayurvedic Products" },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

function Shop() {
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState("featured");
  let list = cat === "all" ? [...products] : products.filter(p => p.categorySlug === cat);
  if (sort === "low") list.sort((a,b)=>a.price-b.price);
  if (sort === "high") list.sort((a,b)=>b.price-a.price);
  return (
    <Layout>
      <div className="container-x py-8">
        <Breadcrumbs items={[{label:"Shop"}]} />
        <h1 className="mt-2 font-serif text-3xl text-primary">Shop All Products</h1>
        <div className="mt-6 grid gap-8 md:grid-cols-[220px_1fr]">
          <aside>
            <h3 className="mb-2 text-sm font-semibold">Categories</h3>
            <ul className="space-y-1 text-sm">
              <li><button onClick={()=>setCat("all")} className={`rounded px-2 py-1 ${cat==="all"?"bg-mint text-primary font-semibold":""}`}>All</button></li>
              {categories.map(c => (
                <li key={c.slug}><button onClick={()=>setCat(c.slug)} className={`rounded px-2 py-1 text-left ${cat===c.slug?"bg-mint text-primary font-semibold":""}`}>{c.name}</button></li>
              ))}
            </ul>
          </aside>
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{list.length} products</div>
              <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm">
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {list.map(p => <ProductCard key={p.slug} p={p} />)}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="text-xs text-muted-foreground">
      <Link to="/" className="hover:text-primary">Home</Link>
      {items.map((it, i) => (
        <span key={i}> / {it.to ? <Link to={it.to as any} className="hover:text-primary">{it.label}</Link> : <span className="text-foreground">{it.label}</span>}</span>
      ))}
    </nav>
  );
}
