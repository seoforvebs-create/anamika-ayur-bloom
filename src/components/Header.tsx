import { Link } from "@tanstack/react-router";
import { Search, Phone, Heart, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { categories } from "@/data/products";

export function Header() {
  const [announce, setAnnounce] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      {announce && (
        <div className="bg-primary text-primary-foreground text-xs">
          <div className="container-x flex items-center justify-between py-2">
            <span>Free Shipping on Ayurvedic Orders Above ₹999 | Herbal Care Tracking</span>
            <button aria-label="Dismiss" onClick={() => setAnnounce(false)}><X className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      )}
      <div className="border-b border-border">
        <div className="container-x flex items-center gap-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground font-serif text-lg font-bold">A</span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-serif text-lg font-bold text-primary">Anamika</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Ayurvedics</span>
            </span>
          </Link>
          <div className="hidden md:flex flex-1 items-center rounded-full border border-border bg-card px-4 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input placeholder="Search Ayurvedic products..." className="ml-2 w-full bg-transparent text-sm outline-none" />
          </div>
          <a href="tel:+918045479148" className="hidden lg:flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-mint"><Phone className="h-4 w-4 text-primary" /></span>
            +91 8045479148
          </a>
          <div className="flex items-center gap-3 text-foreground">
            <button aria-label="Wishlist" className="relative"><Heart className="h-5 w-5" /></button>
            <button aria-label="Cart" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">0</span>
            </button>
            <button aria-label="Account"><User className="h-5 w-5" /></button>
            <button aria-label="Menu" className="md:hidden" onClick={() => setMenuOpen(v => !v)}><Menu className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
      <nav className="border-b border-border bg-card">
        <div className="container-x flex items-center gap-6 py-3 text-sm">
          <div className="relative group">
            <button className="btn-primary !py-2 !px-4 !text-xs">
              <Menu className="h-4 w-4" /> Explore Categories <ChevronDown className="h-3 w-3" />
            </button>
            <div className="invisible absolute left-0 top-full mt-2 w-64 rounded-xl border border-border bg-popover p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 z-50">
              {categories.map(c => (
                <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted">
                  <span>{c.icon}</span> {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className={`${menuOpen ? "flex" : "hidden"} md:flex items-center gap-6 flex-col md:flex-row absolute md:static top-full left-0 right-0 bg-card md:bg-transparent p-4 md:p-0 border-b md:border-0`}>
            <Link to="/" className="hover:text-primary">Home</Link>
            <Link to="/about-us" className="hover:text-primary">About Us</Link>
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <Link to="/category/$slug" params={{slug: "churna-powder"}} className="hover:text-primary">Categories</Link>
            <Link to="/blog" className="hover:text-primary">Blog</Link>
            <Link to="/faq" className="hover:text-primary">FAQ</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
