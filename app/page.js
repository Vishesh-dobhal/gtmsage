import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Solution, BenefitsStats } from "@/components/home/HomeSections";
import WhatWeDo from "@/components/WhatWeDo";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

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
