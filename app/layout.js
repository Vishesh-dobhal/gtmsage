import { Inter_Tight, Space_Grotesk, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

// Manychat uses proprietary faces (ManyChatGravity for headlines, Rooftop for UI).
// Closest free equivalents: Inter Tight (tight grotesk headlines),
// Space Grotesk (quirky uppercase UI/body), Bricolage Grotesque (chunky wordmark).
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

// Page titles and descriptions are reused for the share preview; the image is app/opengraph-image.png.
export const metadata = {
  metadataBase: new URL("https://www.gtmsage.in"),
  title: "GTM Sage — Websites designed to convert visitors into customers",
  description:
    "GTM Sage builds fast, conversion-focused websites and connects them with Google Business Profile, SEO, lead generation and chat automation, so regional businesses get found and get enquiries.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", url: "./", siteName: "GTM Sage", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#2FE37A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${spaceGrotesk.variable} ${bricolage.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
