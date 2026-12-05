import Navbar from "@/components/Navbar";
import Shell from "@/components/services/Shell";
import ServicesHero from "@/components/services/ServicesHero";
import Problem from "@/components/services/Problem";
import Pillars from "@/components/services/Pillars";
import Journey from "@/components/services/Journey";
import Roadmap from "@/components/services/Roadmap";
import ServicesCTA from "@/components/services/ServicesCTA";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export const metadata = {
  title: "Services — GTM Sage | Regional Business Growth & Automation",
  description:
    "Google Business Profile, website development, SEO & GEO, SEO marketing, lead generation and omnichannel chat automation — one connected growth system for regional businesses.",
};

export default function ServicesPage() {
  return (
    <Shell>
      <main>
        <Navbar onLight />
        <ServicesHero />
        <Problem />
        <Pillars />
        <Journey />
        <Roadmap />
        <ServicesCTA />
        <Footer />
        <ChatWidgets />
      </main>
    </Shell>
  );
}
