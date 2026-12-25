import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Solution, BenefitsStats } from "@/components/home/HomeSections";
import WhatWeDo from "@/components/WhatWeDo";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

// Spelled out here: the relative "./" in the layout once came out as /index for the home page on Vercel.
export const metadata = {
  openGraph: { type: "website", url: "https://www.gtmsage.in", siteName: "GTM Sage", locale: "en_IN" },
};

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhatWeDo />
      <Solution />
      <BenefitsStats />
      <FinalCTA />
      <Footer />
      <ChatWidgets />
    </main>
  );
}
