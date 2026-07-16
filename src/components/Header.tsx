import { Link, useRouterState } from "@tanstack/react-router";
import { Search, Phone, Heart, ShoppingCart, User, Menu, X, LogIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import logo from "@/assets/anamika-logo.jpg.asset.json";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";
import { useWishlist } from "@/store/useWishlist";
import { useCart } from "@/store/useCart";
import { useHydrated } from "@/hooks/useHydrated";

type NavItem = { label: string; to: string; params?: { slug: string } };
const NAV: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/category/$slug", params: { slug: "churna-powder" }, label: "Churna & Powder" },
  { to: "/category/$slug", params: { slug: "hair-care-oils" }, label: "Hair Care Oils" },
  { to: "/category/$slug", params: { slug: "health-tonics" }, label: "Health Tonics" },
  { to: "/category/$slug", params: { slug: "skin-care" }, label: "Skin Care" },
  { to: "/category/$slug", params: { slug: "digestive-care" }, label: "Digestive Care" },
  { to: "/category/$slug", params: { slug: "chyawanprash" }, label: "Chyawanprash" },
];

export function Header() {
  const [announce, setAnnounce] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hydrated = useHydrated();
  const wishlistCount = useWishlist((s) => s.items.length);
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSearchOpen(false); setMenuOpen(false); }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  const results = q.trim().length > 0
    ? products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase())).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      {announce && (
        <div className="bg-primary text-primary-foreground text-xs">
          <div className="container-x flex items-center justify-between py-2">
            <span className="truncate">Free Shipping on Ayurvedic Orders Above ₹999 | Herbal Care Tracking</span>
            <button aria-label="Dismiss" onClick={() => setAnnounce(false)}><X className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      )}
      <div className="border-b border-border">
        {/* Top row */}
        <div className="container-x grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 md:gap-6 md:py-4">
          <Link to="/" aria-label="Anamika Ayurvedics home" className="shrink-0">
            <img src={logo.url} alt="Anamika Ayurvedics" className="h-11 w-auto md:h-14 object-contain" />
          </Link>

          {/* Desktop search */}
          <div ref={searchRef} className="relative hidden md:block min-w-0">
            <div className="flex items-center rounded-full border border-border bg-card px-4 py-2">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setSearchOpen(true); }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search Ayurvedic products..."
                className="ml-2 w-full min-w-0 bg-transparent text-sm outline-none"
                aria-label="Search products"
              />
            </div>
            {searchOpen && results.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-96 overflow-auto rounded-xl border border-border bg-popover p-2 shadow-lg">
                {results.map(r => (
                  <Link key={r.slug} to="/products/$slug" params={{ slug: r.slug }} onClick={() => { setQ(""); setSearchOpen(false); }} className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted">
                    <img src={r.image} alt="" className="h-10 w-10 rounded object-contain bg-cream" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.category}</div>
                    </div>
                    <div className="text-sm font-semibold">₹{r.price}</div>
                  </Link>
                ))}
              </div>
            )}
            {searchOpen && q.trim() && results.length === 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-border bg-popover p-4 text-sm text-muted-foreground shadow-lg">No products found for "{q}"</div>
            )}
          </div>

          <div className="flex items-center gap-3 text-foreground sm:gap-4">
            <a href={`tel:${PHONE_TEL}`} className="hidden lg:flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mint"><Phone className="h-4 w-4 text-primary" /></span>
              <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
            </a>
            <Link to="/wishlist" aria-label="Wishlist" className="relative">
              <Heart className="h-5 w-5" />
              {hydrated && wishlistCount > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">{wishlistCount}</span>}
            </Link>
            <Link to="/auth" aria-label="Account" className="hidden sm:inline-flex"><User className="h-5 w-5" /></Link>
            <Link to="/cart" aria-label="Cart" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">{hydrated ? cartCount : 0}</span>
            </Link>
            <Link to="/auth" aria-label="Login" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-primary">
              <LogIn className="h-4 w-4" /><span className="hidden lg:inline">Login</span>
            </Link>
            <button aria-label="Menu" className="md:hidden" onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search (below icons, same header block) */}
        <div className="container-x pb-3 md:hidden">
          <div ref={searchRef} className="relative">
            <div className="flex items-center rounded-full border border-border bg-card px-4 py-2">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setSearchOpen(true); }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search products..."
                className="ml-2 w-full min-w-0 bg-transparent text-sm outline-none"
                aria-label="Search products"
              />
            </div>
            {searchOpen && q.trim() && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-auto rounded-xl border border-border bg-popover p-2 shadow-lg">
                {results.length > 0 ? results.map(r => (
                  <Link key={r.slug} to="/products/$slug" params={{ slug: r.slug }} onClick={() => { setQ(""); setSearchOpen(false); }} className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted">
                    <img src={r.image} alt="" className="h-10 w-10 rounded object-contain bg-cream" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{r.name}</div>
                      <div className="text-xs text-muted-foreground">₹{r.price}</div>
                    </div>
                  </Link>
                )) : <div className="p-2 text-sm text-muted-foreground">No products found</div>}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop nav */}
      <nav className="hidden md:block border-b border-border bg-card">
        <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-2 py-3 text-sm">
          {NAV.map((n) => (
            n.params
              ? <Link key={n.label} to={n.to} params={n.params} className="hover:text-primary">{n.label}</Link>
              : <Link key={n.label} to={n.to} className="hover:text-primary">{n.label}</Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="container-x flex flex-col py-2">
            {NAV.map((n) => (
              n.params
                ? <Link key={n.label} to={n.to} params={n.params} onClick={() => setMenuOpen(false)} className="py-2 text-sm hover:text-primary">{n.label}</Link>
                : <Link key={n.label} to={n.to} onClick={() => setMenuOpen(false)} className="py-2 text-sm hover:text-primary">{n.label}</Link>
            ))}
            <div className="mt-2 border-t border-border pt-2 flex flex-col">
              <Link to="/auth" onClick={() => setMenuOpen(false)} className="py-2 text-sm text-primary font-semibold">Login / Sign Up</Link>
              <a href={`tel:${PHONE_TEL}`} className="py-2 text-sm font-semibold text-primary">{PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
