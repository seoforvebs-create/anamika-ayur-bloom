import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Breadcrumbs } from "./shop";
import { getPost, blogPosts } from "@/data/products";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const p = getPost(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Post not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData;
    return {
      meta: [
        { title: `${p.title} | Anamika Ayurvedics Blog` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:image", content: p.image },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${p.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          image: p.image,
          datePublished: p.date,
          author: { "@type": "Organization", name: "Anamika Ayurvedics" },
        }),
      }],
    };
  },
  notFoundComponent: () => <Layout><div className="container-x py-20 text-center"><h1 className="font-serif text-3xl">Post not found</h1></div></Layout>,
  component: Post,
});

function Post() {
  const p = Route.useLoaderData();
  const others = blogPosts.filter(b => b.slug !== p.slug).slice(0, 3);
  return (
    <Layout>
      <article className="container-x py-10 max-w-3xl">
        <Breadcrumbs items={[{label:"Blog",to:"/blog"},{label:p.title}]} />
        <span className="mt-4 inline-block rounded bg-mint px-2 py-0.5 text-xs font-semibold text-primary">{p.category}</span>
        <h1 className="mt-2 font-serif text-4xl text-primary">{p.title}</h1>
        <div className="mt-2 text-xs text-muted-foreground">{p.date}</div>
        <img src={p.image} alt={p.title} className="mt-6 w-full rounded-2xl bg-cream object-contain p-6" />
        <div className="prose prose-sm mt-6 text-foreground/90">{p.body}</div>
      </article>
      <section className="container-x pb-14">
        <h2 className="font-serif text-2xl text-primary">More Articles</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {others.map(b => (
            <Link key={b.slug} to="/blog/$slug" params={{slug: b.slug}} className="rounded-xl border border-border p-4 hover:shadow-md">
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{b.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
