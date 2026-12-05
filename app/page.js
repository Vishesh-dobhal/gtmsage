import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import WhatWeDo from "@/components/WhatWeDo";
import Experiences from "@/components/Experiences";
import Capabilities from "@/components/Capabilities";
import WhySage from "@/components/WhySage";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProofStrip />
      <WhatWeDo />
      <Experiences />
      <Capabilities />
      <WhySage />
      <FinalCTA />
      <Footer />
      <ChatWidgets />
    </main>
  );
}
