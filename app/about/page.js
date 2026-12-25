import Navbar from "@/components/Navbar";
import Shell from "@/components/services/Shell";
import { AboutHero } from "@/components/pages/Heroes";
import { OriginStory, Philosophy, Pillars, MissionValues, WhyChoose, Guidance, ClosingCTA, aboutSectors } from "@/components/pages/StorySections";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export const metadata = {
  title: "About us — GTM Sage",
  description: "Who GTM Sage is and how we help regional businesses grow.",
};

export default function Page() {
  return (
    <Shell>
      <main>
        <Navbar onLight />
        <AboutHero />
        <OriginStory />
        <Guidance />
        <Philosophy />
        <Pillars />
        <MissionValues />
        <WhyChoose sectors={aboutSectors} intro="Purpose-built for jewellery & retail showrooms, metals & building-material dealers, real estate & developers, clinics & healthcare centers, hospitality & PGs, and multi-branch SMEs across Tier-1, Tier-2, and Tier-3 India." />
        <ClosingCTA />
        <Footer />
        <ChatWidgets />
      </main>
    </Shell>
  );
}
