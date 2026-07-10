import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Anamika Ayurvedics | Herbal Wellness from Kanpur" },
      { name: "description", content: "Anamika Ayurvedics is a Kanpur-based Ayurvedic manufacturer crafting quality-assured herbal remedies rooted in tradition." },
      { property: "og:url", content: "/about-us" },
    ],
    links: [{ rel: "canonical", href: "/about-us" }],
  }),
  component: () => (
    <Layout>
      <div className="container-x py-12 max-w-3xl">
        <h1 className="font-serif text-4xl text-primary">About Anamika Ayurvedics</h1>
        <p className="mt-4 text-foreground/80">Anamika Ayurvedics is a Kanpur-based Ayurvedic manufacturer with a legacy of crafting natural, herbal remedies for everyday wellness. Rooted in classical Ayurvedic wisdom, our formulations are prepared with quality-assured herbs, traditional processes and a commitment to authenticity.</p>
        <h2 className="mt-8 font-serif text-2xl text-primary">Our Mission</h2>
        <p className="mt-3 text-foreground/80">To make time-tested Ayurvedic care accessible to modern families — through churnas, oils, tonics and rejuvenators that support daily balance and long-term wellbeing.</p>
        <h2 className="mt-8 font-serif text-2xl text-primary">Manufacturing Philosophy</h2>
        <p className="mt-3 text-foreground/80">Every product is prepared in our Kanpur facility under strict quality controls, using carefully sourced herbs and classical Ayurvedic methods. We believe good Ayurveda is patient, honest and rooted in nature.</p>
      </div>
    </Layout>
  ),
});
