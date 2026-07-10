import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "./shop";
import { getCategory, productsByCategory } from "@/data/products";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const c = getCategory(params.slug);
    if (!c) throw notFound();
    return { category: c, products: productsByCategory(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Category not found" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.category;
    return {
      meta: [
        { title: `${c.name} — Ayurvedic ${c.name} | Anamika Ayurvedics` },
        { name: "description", content: `Explore authentic Ayurvedic ${c.name.toLowerCase()} from Anamika Ayurvedics, Kanpur.` },
        { property: "og:title", content: `${c.name} — Anamika Ayurvedics` },
        { property: "og:url", content: `/category/${c.slug}` },
      ],
      links: [{ rel: "canonical", href: `/category/${c.slug}` }],
    };
  },
  notFoundComponent: () => <Layout><div className="container-x py-20 text-center"><h1 className="font-serif text-3xl">Category not found</h1><Link to="/shop" className="btn-primary mt-4">Back to shop</Link></div></Layout>,
  component: CategoryPage,
});

function CategoryPage() {
  const { category, products: list } = Route.useLoaderData();
  return (
    <Layout>
      <div className="container-x py-8">
        <Breadcrumbs items={[{label:"Shop",to:"/shop"},{label:category.name}]} />
        <div className="mt-6 rounded-2xl bg-mint p-8">
          <div className="text-4xl">{category.icon}</div>
          <h1 className="mt-2 font-serif text-3xl text-primary">{category.name}</h1>
          <p className="text-sm text-muted-foreground">{list.length} Ayurvedic products in this category</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {list.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
        {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">No products yet. <Link to="/shop" className="text-primary underline">Browse all</Link></p>}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
        {products.length === 0 && <p className="mt-10 text-center text-muted-foreground">No products yet. <Link to="/shop" className="text-primary underline">Browse all</Link></p>}
      </div>
    </Layout>
  );
}
