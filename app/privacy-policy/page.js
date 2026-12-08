import Navbar from "@/components/Navbar";
import Shell from "@/components/services/Shell";
import PrivacyContent from "@/components/pages/PrivacyContent";
import Footer from "@/components/Footer";
import ChatWidgets from "@/components/ChatWidgets";

export const metadata = {
  title: "Privacy Policy — GTM Sage",
  description: "How GTM Sage collects, uses, stores, and safeguards your personal data.",
};

export default function Page() {
  return (
    <Shell>
      <main>
        <Navbar onLight />
        <PrivacyContent />
        <Footer />
        <ChatWidgets />
      </main>
    </Shell>
  );
}
