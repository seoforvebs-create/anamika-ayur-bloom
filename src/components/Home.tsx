import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Truck, Headphones, RefreshCw, ShieldCheck, ArrowRight, Star, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products, categories, blogPosts } from "@/data/products";
import heroAmla from "@/assets/hero-amla.png.asset.json";

const features = [
  { icon: Truck, title: "Free Shipping", sub: "On orders above ₹999" },
  { icon: Headphones, title: "24×7 Support", sub: "Ayurvedic care advice" },
  { icon: RefreshCw, title: "30 Days Return", sub: "Easy hassle-free returns" },
  { icon: ShieldCheck, title: "Secure Payment", sub: "100% safe checkout" },
];

export function Home() {
  return (
    <Layout>
      {/* 1. Hero */}
      <section className="container-x pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-black text-white">
          <img
            src={heroAmla.url}
            alt="Anamika Amla Churna — authentic Ayurvedic herbal powder"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
          <div className="relative grid gap-8 p-8 md:grid-cols-2 md:p-14 lg:p-16">
            <div className="flex flex-col justify-center">
              <span className="mb-4 inline-flex w-max items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Pure · Herbal · Trusted
              </span>
              <h1 className="font-serif text-3xl leading-[1.1] md:text-5xl lg:text-6xl">
                Ancient Ayurveda,<br />
                <span className="text-primary">Modern Wellness.</span>
              </h1>
              <p className="mt-5 max-w-md text-sm opacity-90 md:text-base">
                Discover authentic churnas, herbal oils and traditional tonics — hand-crafted in Kanpur with time-honoured Ayurvedic wisdom.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/shop" className="btn-primary">Shop Collection <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/about-us" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold hover:bg-white/10">Our Story</Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-xs opacity-90">
                <div><div className="text-xl font-bold text-primary">21+</div>Products</div>
                <div className="h-8 w-px bg-white/20" />
                <div><div className="text-xl font-bold text-primary">100%</div>Natural</div>
                <div className="h-8 w-px bg-white/20" />
                <div><div className="text-xl font-bold text-primary">10k+</div>Happy Customers</div>
              </div>
            </div>
            <div className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* 2. Feature icons (desktop only – mobile shows above footer) */}
      <section className="container-x mt-8 hidden md:block">
        <div className="grid gap-4 rounded-2xl bg-card p-4 shadow-sm md:grid-cols-4">
          {features.map(f => (
            <div key={f.title} className="flex items-center gap-3 p-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-primary"><f.icon className="h-5 w-5" /></span>
              <div>
                <div className="text-sm font-semibold">{f.title}</div>
                <div className="text-xs text-muted-foreground">{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 3. Daily Discount */}
      <SectionHeader title="Daily Discount You'll Love" />
      <div className="container-x">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products.slice(0, 6).map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>

      {/* 4. Best Selling – green banner */}
      <section className="container-x mt-14">
        <div className="rounded-3xl bg-mint p-6 md:p-10">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-primary">Best Selling Products</h2>
              <p className="text-sm text-muted-foreground">Loved by thousands of Ayurveda enthusiasts</p>
            </div>
            <div className="flex gap-2">
              <button aria-label="Prev" className="grid h-9 w-9 place-items-center rounded-full bg-card"><ChevronLeft className="h-4 w-4" /></button>
              <button aria-label="Next" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {products.slice(6, 12).map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* 5. Shop by Category */}
      <SectionHeader title="Shop by Category" subtitle="Explore Ayurvedic wellness by need" />
      <div className="container-x">
        <div className="grid grid-cols-4 gap-4 md:grid-cols-8">
          {categories.map(c => (
            <Link key={c.slug} to="/category/$slug" params={{slug: c.slug}} className="group flex flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-3xl transition group-hover:bg-mint">{c.icon}</span>
              <span className="mt-2 text-xs font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 6. Top Selling – split */}
      <section className="container-x mt-14">
        <div className="grid gap-6 rounded-3xl bg-pale-yellow p-6 md:grid-cols-3 md:p-10">
          <div className="relative overflow-hidden rounded-2xl bg-card p-6">
            <img src={products[18].image} alt="Featured" className="mx-auto h-48 object-contain" />
            <h3 className="mt-4 font-serif text-2xl text-primary">Stay Fit. Stay Healthy.</h3>
            <p className="mt-1 text-sm text-muted-foreground">Discover Ayurvedic tonics for daily vitality.</p>
            <Link to="/shop" className="btn-secondary mt-4">Explore Wellness</Link>
          </div>
          <div className="md:col-span-2 grid gap-6 sm:grid-cols-2">
            {[["Top Rated", products.slice(0,3)], ["Top Items", products.slice(3,6)]].map(([title, list]: any) => (
              <div key={title}>
                <h4 className="mb-3 font-semibold">{title}</h4>
                <div className="space-y-3">
                  {list.map((p: any) => (
                    <div key={p.slug} className="flex items-center gap-3 rounded-xl bg-card p-3">
                      <img src={p.image} alt={p.name} className="h-14 w-14 rounded-lg bg-cream object-contain p-1" />
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-sm font-semibold">{p.name}</div>
                        <div className="flex text-secondary text-xs">{[0,1,2,3,4].map(i => <Star key={i} className="h-3 w-3 fill-current" />)}</div>
                        <div className="text-xs font-bold">₹{p.price}</div>
                      </div>
                      <button aria-label="Add" className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground"><Plus className="h-4 w-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Products */}
      <SectionHeader title="Our Products" />
      <OurProducts />

      {/* 8. Three promo strip */}
      <section className="container-x mt-14 grid gap-4 md:grid-cols-3">
        {[
          { title: "Your Health, Our Priority", bg: "bg-blush" },
          { title: "Your Partner in Wellness", bg: "bg-secondary/40" },
          { title: "Ayurveda Made Simple", bg: "bg-mint" },
        ].map(b => (
          <div key={b.title} className={`rounded-2xl ${b.bg} p-6`}>
            <h3 className="font-serif text-lg">{b.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">Curated remedies rooted in tradition.</p>
            <Link to="/shop" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Shop Now <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        ))}
      </section>

      {/* 9. Newly Launched */}
      <section className="container-x mt-14">
        <div className="rounded-3xl bg-light-teal p-6 md:p-10">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-primary">Newly Launched Products</h2>
              <p className="text-sm text-muted-foreground">Fresh from our Kanpur workshop</p>
            </div>
            <Link to="/shop" className="btn-primary hidden md:inline-flex">View All Products</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {products.slice(12, 17).map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* 10. Hot Deals */}
      <section className="container-x mt-14">
        <div className="grid gap-6 rounded-3xl bg-card p-6 shadow-sm md:grid-cols-5 md:p-8">
          <div className="md:col-span-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary">Limited Time</span>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl text-primary">Hot Deals This Week</h2>
            <Countdown />
            <Link to="/shop" className="btn-secondary mt-5">View All Deals</Link>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {products.slice(2, 6).map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* 11. Two column banners */}
      <section className="container-x mt-14 grid gap-6 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl bg-light-teal p-6">
          <div className="flex-1">
            <span className="text-xs font-bold uppercase text-primary">Freshest</span>
            <h3 className="mt-1 font-serif text-xl">Healthy Eating & Nutritional Wellness</h3>
            <p className="mt-1 text-xs text-muted-foreground">Sale up to 50% Off</p>
            <Link to="/shop" className="btn-primary mt-3">Shop Now</Link>
          </div>
          <img src={products[3].image} alt="" className="h-32 object-contain" />
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-pale-yellow p-6">
          <div className="flex-1">
            <span className="text-xs font-bold uppercase text-primary">Freshest</span>
            <h3 className="mt-1 font-serif text-xl">Healthy Ayurvedic Habits for Everyday</h3>
            <p className="mt-1 text-xs text-muted-foreground">Sale up to 40% Off</p>
            <Link to="/shop" className="btn-primary mt-3">Shop Now</Link>
          </div>
          <img src={products[6].image} alt="" className="h-32 object-contain" />
        </div>
      </section>

      {/* 12. Latest Blog */}
      <SectionHeader title="Latest Blog" action={<Link to="/blog" className="text-sm font-semibold text-primary">View All</Link>} />
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map(b => (
            <Link key={b.slug} to="/blog/$slug" params={{slug: b.slug}} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-cream">
                <img src={b.image} alt={b.title} loading="lazy" className="h-full w-full object-contain transition group-hover:scale-105" />
              </div>
              <div className="p-4">
                <span className="inline-block rounded bg-mint px-2 py-0.5 text-[10px] font-semibold text-primary">{b.category}</span>
                <div className="mt-2 text-[11px] text-muted-foreground">{b.date} · 0 Comments</div>
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold group-hover:text-primary">{b.title}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-secondary">Read More <ArrowRight className="h-3 w-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 13. Newsletter */}
      <section className="container-x mt-14">
        <div className="rounded-3xl bg-primary p-8 text-center text-primary-foreground">
          <h2 className="font-serif text-2xl">Subscribe to our Newsletter</h2>
          <p className="mt-1 text-sm opacity-80">Ayurvedic tips, offers and new launches — straight to your inbox.</p>
          <form className="mx-auto mt-5 flex max-w-md rounded-full bg-card p-1.5">
            <input placeholder="Enter your email" className="flex-1 bg-transparent px-4 text-sm text-foreground outline-none" />
            <button className="btn-secondary">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Feature icons (mobile only – shown right above footer) */}
      <section className="container-x mt-10 md:hidden">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-card p-3 shadow-sm">
          {features.map(f => (
            <div key={f.title} className="flex items-center gap-2 p-2">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint text-primary"><f.icon className="h-4 w-4" /></span>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold">{f.title}</div>
                <div className="truncate text-[10px] text-muted-foreground">{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>

  );
}

function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="container-x mt-14 mb-6 flex items-end justify-between">
      <div>
        <h2 className="font-serif text-2xl md:text-3xl text-primary">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function OurProducts() {
  const filters = ["All Products", ...categories.slice(0, 5).map(c => c.name)];
  const [active, setActive] = useState(filters[0]);
  const list = active === "All Products" ? products.slice(0, 12) : products.filter(p => p.category === active).slice(0, 12);
  return (
    <div className="container-x">
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map(f => (
          <button key={f} onClick={() => setActive(f)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${active===f?"bg-primary text-primary-foreground":"bg-muted text-foreground hover:bg-mint"}`}>{f}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {list.map(p => <ProductCard key={p.slug} p={p} />)}
      </div>
      <div className="mt-8 text-center">
        <Link to="/shop" className="btn-primary">View All Products</Link>
      </div>
    </div>
  );
}

function Countdown() {
  const [t, setT] = useState({ d: 3, h: 12, m: 45, s: 22 });
  useEffect(() => {
    const i = setInterval(() => setT(x => {
      let { d, h, m, s } = x;
      s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; d--; } if (d < 0) d = 0;
      return { d, h, m, s };
    }), 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="mt-4 flex gap-2">
      {[["Days", t.d], ["Hrs", t.h], ["Min", t.m], ["Sec", t.s]].map(([l, v]) => (
        <div key={l as string} className="rounded-lg bg-mint px-3 py-2 text-center">
          <div className="text-lg font-bold text-primary">{String(v).padStart(2,"0")}</div>
          <div className="text-[10px] text-muted-foreground">{l}</div>
        </div>
      ))}
    </div>
  );
}
