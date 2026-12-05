import Navbar from "@/components/Navbar";
import Shell from "@/components/services/Shell";
import { WhyHero } from "@/components/pages/Heroes";
import { OriginStory, Philosophy, Pillars, MissionValues, WhyChoose, ClosingCTA, whySectors } from "@/components/pages/StorySections";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export const metadata = {
  title: "Why GTM Sage",
  description: "Why regional businesses choose one connected growth system.",
};

export default function Page() {
  return (
    <Shell>
      <main>
        <Navbar onLight />
        <WhyHero />
        <OriginStory />
        <Philosophy />
        <Pillars />
        <MissionValues />
        <WhyChoose sectors={whySectors} intro="Purpose-built for 14+ high-trust regional sectors — from jewellery showrooms and building-material dealers to clinics, hotels, coaching institutes and banquet venues — across Tier-1, Tier-2, and Tier-3 India." />
        <ClosingCTA />
        <Footer />
        <ChatWidgets />
      </main>
    </Shell>
  );
}
