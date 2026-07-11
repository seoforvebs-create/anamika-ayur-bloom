import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { categories } from "@/data/products";
import logo from "@/assets/anamika-logo.jpg.asset.json";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="container-x grid gap-8 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo.url} alt="Anamika Ayurvedics" className="h-11 w-11 rounded-full bg-white object-cover" />
            <span className="font-serif text-xl font-bold">Anamika Ayurvedics</span>
          </div>
          <p className="mt-3 text-sm opacity-80">Kanpur-based Ayurvedic manufacturer crafting trusted herbal remedies for natural, everyday wellness.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">About</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/about-us" className="hover:text-secondary">About Us</Link></li>
            <li><Link to="/terms" className="hover:text-secondary">Terms & Conditions</Link></li>
            <li><Link to="/return-policy" className="hover:text-secondary">Return Policy</Link></li>
            <li><Link to="/contact" className="hover:text-secondary">Become a Retailer</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-secondary">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Categories</h4>
          <ul className="space-y-2 text-sm opacity-90">
            {categories.slice(0, 6).map(c => (
              <li key={c.slug}><Link to="/category/$slug" params={{slug: c.slug}} className="hover:text-secondary">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Contact Info</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> B No 117/Q/455 C, Sharda Nagar, Kanpur, Uttar Pradesh, 208025, India</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5" /> <a href={`tel:${PHONE_TEL}`} className="hover:text-secondary">{PHONE_DISPLAY}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5" /> care@anamikaayurvedics.com</li>
          </ul>
          <div className="mt-4 flex gap-2 text-xs opacity-80">VISA · MC · UPI · Paytm</div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-80">
        Copyright © 2026 | All rights reserved. Managed by{" "}
        <a href="https://perfoptim.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-secondary">perfoptim</a>
      </div>
    </footer>
  );
}
