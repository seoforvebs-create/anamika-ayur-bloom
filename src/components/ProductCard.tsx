import { Link } from "@tanstack/react-router";
import { Heart, MessageCircle, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useWishlist } from "@/store/useWishlist";
import { useCart } from "@/store/useCart";
import { useHydrated } from "@/hooks/useHydrated";
import { productEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export function ProductCard({ p }: { p: Product }) {
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const toggle = useWishlist((s) => s.toggle);
  const items = useWishlist((s) => s.items);
  const addCart = useCart((s) => s.add);
  const hydrated = useHydrated();
  const wished = hydrated && items.includes(p.slug);

  const onAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addCart(p.slug, 1);
    window.open(whatsappUrl(productEnquiryMessage(p, 1)), "_blank", "noopener");
  };

  const onWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(p.slug);
  };

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border bg-card p-3 shadow-sm transition hover:shadow-md">
      {p.badge && (
        <span className="absolute left-3 top-3 z-10 rounded-md bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground">
          {p.badge}
        </span>
      )}
      <button onClick={onWish} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} className={`absolute right-3 top-3 z-10 rounded-full bg-white/90 p-1.5 transition ${wished ? "text-destructive" : "text-muted-foreground hover:text-destructive"}`}>
        <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
      </button>
      <Link to="/products/$slug" params={{ slug: p.slug }} className="block">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-cream">
          <img src={p.image} alt={p.name} loading="lazy" className="max-h-[85%] max-w-[85%] object-contain transition group-hover:scale-105" />
        </div>
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center gap-1 text-xs text-secondary">
          {[0,1,2,3,4].map(i => <Star key={i} className="h-3 w-3 fill-current" />)}
          <span className="ml-1 text-muted-foreground">({p.reviews})</span>
        </div>
        <Link to="/products/$slug" params={{ slug: p.slug }} className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-foreground hover:text-primary">
          {p.name}
        </Link>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-bold text-foreground">₹{p.price}</span>
          <span className="text-xs text-muted-foreground line-through">₹{p.mrp}</span>
          <span className="text-xs font-semibold text-primary">{off}% OFF</span>
        </div>
        <button onClick={onAddToCart} className="btn-primary mt-3 w-full">
          <MessageCircle className="h-4 w-4" /> Order on WhatsApp
        </button>
      </div>
    </div>
  );
}
