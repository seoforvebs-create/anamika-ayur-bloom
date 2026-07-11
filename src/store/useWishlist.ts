import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  items: string[];
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  has: (slug: string) => boolean;
};

export const useWishlist = create<State>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (slug) =>
        set((s) => ({
          items: s.items.includes(slug) ? s.items.filter((x) => x !== slug) : [...s.items, slug],
        })),
      remove: (slug) => set((s) => ({ items: s.items.filter((x) => x !== slug) })),
      has: (slug) => get().items.includes(slug),
    }),
    { name: "anamika_wishlist_v1" },
  ),
);
