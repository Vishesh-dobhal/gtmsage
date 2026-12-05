import Navbar from "@/components/Navbar";
import Shell from "@/components/services/Shell";
import { ContactHero } from "@/components/pages/Heroes";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export const metadata = {
  title: "Contact — GTM Sage",
  description: "Talk to GTM Sage about growing your business.",
};

export default function Page() {
  return (
    <Shell>
      <main>
        <Navbar onLight />
        <ContactHero />
        <Footer />
        <ChatWidgets />
      </main>
    </Shell>
  );
}
