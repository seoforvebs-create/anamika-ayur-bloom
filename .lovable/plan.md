## Anamika Ayurvedics — Fix & Enhancement Plan

### 1. Branding
- Upload `user-uploads://logo.jpg` as a Lovable Asset and use it in `Header.tsx` and `Footer.tsx` (replace the "A" circle mark).
- Make product images in the Hero/header floating decoration render with transparent background (use `mix-blend-multiply` / `bg-transparent` container + swap to PNG cutouts where available).

### 2. Contact / WhatsApp
- Global find-and-replace phone `+91 8045479148` → `+91 8047796872` in Header, Footer, Contact page, JSON-LD, and any tel: links.
- Add a shared `WHATSAPP_NUMBER` constant (`918047796872`).
- "Add to Cart" (both ProductCard and Product Detail page) → opens WhatsApp with a prefilled message containing product name, slug, price, quantity, page URL. Same behaviour for Buy Now.
- Currently clicking Add to Cart on card sometimes triggers the parent Link — wrap the button with `e.preventDefault(); e.stopPropagation();` to fix bubbling into the product link.

### 3. Product Images (correct mapping)
Upload the 8 user-provided images via `lovable-assets` and remap in `src/data/products.ts`:
- `Trifala-Powder.jpg` → Trifala Powder
- `Musli-pak.jpg` → Musli Pak
- `Special-musli-pak.png` → Special Musli Pak
- `MahaBhrangraj.png` → Maha Bhringraj Oil
- `Nimmouri-Harbal1.jpg` → Nimmouri Sat
- `Satritha-sat1.png` → Satritha Sat
- `Trifala-awleh.png` → Trifala Awleh
- `trifala-oil.png` → Trifala Hair Oil
Keep existing CDN assets for the other products.

### 4. Header / Navigation
- Replace the `group-hover` "Explore Categories" dropdown with a controlled `useState` open/close (click to toggle, click outside to close, links inside are real `<Link>` so they navigate).
- Mobile layout: put logo on the left, hamburger on the right, search bar collapses under. Use `grid-cols-[auto_1fr_auto]` on the top row with `min-w-0` + `truncate` so it doesn't wrap.
- Mobile menu (`menuOpen`) auto-closes on link click and on route change (`useRouterState` effect).
- Account button → `<Link to="/auth">` (see step 8).
- Wishlist and Cart icons → `<Link>` to `/wishlist` and `/cart`; counters read from stores.

### 5. Ajax Search
- Add a client-side search dropdown in the header: filters `products` by name/category as user types, shows top 6 results with thumbnail + price, each linking to `/products/$slug`.
- Debounced (150ms), closes on outside click / Escape / route change.

### 6. Wishlist + Cart (persistent)
- Create `src/store/useWishlist.ts` and `src/store/useCart.ts` using Zustand + `persist` middleware (localStorage).
- Header counters subscribe to these stores.
- Wishlist page at `/wishlist` (noindex) showing saved products with remove + move-to-WhatsApp buttons.
- Cart page: list items, quantity +/-, remove, subtotal, "Checkout via WhatsApp" button that opens `wa.me/918047796872` with the full order summary.
- Checkout page: name/phone/address form → also submits via WhatsApp deep link (no backend).
- Keep `noindex, nofollow` on `/cart`, `/checkout`, `/wishlist`, `/auth`.

### 7. SEO validation pass
- Run the SEO scanner (`seo_chat--trigger_scan`) after edits and mark findings fixed.
- Audit every route for: unique `<title>`, unique `description`, absolute canonical (`https://anamika-roots.lovable.app/...`), `og:title/description/type/url`, `twitter:card`, and JSON-LD:
  - Root: Organization + WebSite
  - Home: LocalBusiness (phone updated)
  - `/products/$slug`: Product + BreadcrumbList
  - `/category/$slug`: BreadcrumbList + ItemList
  - `/blog`, `/blog/$slug`: BlogPosting + BreadcrumbList
  - `/faq`: FAQPage
  - `/about`, `/contact`, `/shop`: BreadcrumbList
- Move `canonical` to leaves only; ensure `og:image` only on leaves with a real image.
- Verify `sitemap.xml` lists all routes with the correct BASE_URL; `robots.txt` disallows `/cart`, `/checkout`, `/wishlist`, `/auth`.

### 8. Auth (Account / Login-Signup)
- Enable **Lovable Cloud** to power auth (email+password, no email confirmation for dev).
- Create `/auth` route with tabs Login | Sign Up (email, password; signup optional name). On success redirect to `/`.
- Add `onAuthStateChange` listener at root; header account icon shows user initial + dropdown (Profile / Wishlist / Logout) when signed in, otherwise links to `/auth`.
- `profiles` table? → **Question for you below** (default: yes, minimal name + phone so WhatsApp checkout can prefill).
- Password reset page `/reset-password`.

### 9. QA
- Playwright smoke test: home renders, category dropdown opens, mobile menu opens/closes, add-to-cart opens WhatsApp with correct text, wishlist persists across reload, `/auth` sign-up+login works, product pages show correct images.
- Re-run SEO scan; mark findings fixed.

---

### Technical notes
- WhatsApp deep link format: `https://wa.me/918047796872?text=<encoded>`; message template includes product name, price, qty, and page URL.
- Zustand persist keys: `anamika_wishlist_v1`, `anamika_cart_v1`.
- All new interactive header pieces are client-only (no SSR concerns) but rendered inside SSR shell using `useHydrated()` guard where counters would mismatch.

### One clarifying question before I start
Do you want the "Account" login flow to store extra profile fields (name + phone) so WhatsApp checkout can prefill them, or is email-only login enough? (Default I'll use: name + phone in a `profiles` table.)
