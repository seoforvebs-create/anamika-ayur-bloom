import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { blogPosts } from "@/data/products";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Ayurvedic Wellness Blog | Anamika Ayurvedics" },
      { name: "description", content: "Ayurvedic health tips, herbal remedies and wellness guides from Anamika Ayurvedics." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <Layout>
      <div className="container-x py-10">
        <h1 className="font-serif text-3xl text-primary">Ayurvedic Wellness Blog</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tips, remedies and stories from the Anamika kitchen.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map(b => (
            <Link key={b.slug} to="/blog/$slug" params={{slug: b.slug}} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden">
              <div className="aspect-[4/3] bg-cream"><img src={b.image} alt={b.title} loading="lazy" className="h-full w-full object-contain" /></div>
              <div className="p-5">
                <span className="rounded bg-mint px-2 py-0.5 text-[10px] font-semibold text-primary">{b.category}</span>
                <h2 className="mt-2 font-serif text-lg group-hover:text-primary">{b.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{b.excerpt}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-secondary">Read More <ArrowRight className="h-3 w-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
