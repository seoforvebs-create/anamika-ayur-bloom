export const WHATSAPP_NUMBER = "918047796872";
export const PHONE_DISPLAY = "+91 8047796872";
export const PHONE_TEL = "+918047796872";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(p: { name: string; slug: string; price: number }, qty = 1) {
  const url = typeof window !== "undefined" ? `${window.location.origin}/products/${p.slug}` : `/products/${p.slug}`;
  return `Hello Anamika Ayurvedics,\n\nI'd like to order:\n• ${p.name} (x${qty}) — ₹${p.price}\n\nProduct link: ${url}\n\nPlease share payment and delivery details.`;
}

export function cartEnquiryMessage(items: { name: string; slug: string; price: number; qty: number }[]) {
  const lines = items.map((i) => `• ${i.name} (x${i.qty}) — ₹${i.price * i.qty}`).join("\n");
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return `Hello Anamika Ayurvedics,\n\nI'd like to place this order:\n${lines}\n\nSubtotal: ₹${total}\n\nPlease share payment and delivery details.`;
}
