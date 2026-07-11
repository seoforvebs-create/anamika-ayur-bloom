import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products, categories, blogPosts } from "@/data/products";

const BASE_URL = "https://anamika-roots.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const paths = [
          "/", "/about-us", "/shop", "/blog", "/contact", "/faq", "/terms", "/privacy-policy", "/return-policy",
          ...categories.map(c => `/category/${c.slug}`),
          ...products.map(p => `/products/${p.slug}`),
          ...blogPosts.map(b => `/blog/${b.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
