import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Anamika Ayurvedics" }, { name: "description", content: "How Anamika Ayurvedics collects and uses personal information." }], links: [{ rel: "canonical", href: "/privacy-policy" }] }),
  component: () => (
    <Layout><div className="container-x py-12 max-w-3xl">
      <h1 className="font-serif text-4xl text-primary">Privacy Policy</h1>
      <p className="mt-4 text-foreground/80">We collect only the minimum personal information needed to fulfil your order — name, address, contact and payment details. Your information is never sold and is used solely to serve you.</p>
    </div></Layout>
  ),
});
