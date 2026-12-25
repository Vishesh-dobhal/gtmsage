// All copy lives here so sections stay purely presentational.

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Why GTM Sage", href: "/why-gtm-sage" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  lines: ["Get a website designed to", "convert visitors into", "customers 24/7."],
  sub: "Most business websites feel outdated and bring in zero leads.",
  primary: "Get a Website That Converts",
  secondary: "See the Numbers",
};

export const HOME = {
  solution:
    "GTMSAGE builds custom websites that turn everyday visitors into leads. Using design, technology, and digital marketing, we help your business create online visibility, get noticed, reach the right people, and grow.",
  industry: "Whatever your industry, GTMSAGE works for you",
  benefits: ["Convert More customers", "Get Found on Google", "Boost Credibility", "Save Time on Admin"],
  stats: [
    { value: 70, suffix: "%", text: "of small business websites have no clear call to action" },
    { value: 88, suffix: "%", text: "of people research a business online before booking" },
    { value: 4, suffix: "x", text: "more conversions from a well- vs. poorly-designed site" },
    { value: 75, suffix: "%", text: "of visitors judge a business's credibility by its website" },
  ],
  cta: {
    lines: ["Ready to turn visitors", "into customers?"],
    sub: "Let's build a website that works for your business 24/7.",
    button: "Let's Talk",
  },
};

export const SERVICES = [
  {
    key: "site",
    title: "Websites that make an impact",
    text: "Fast, beautiful, conversion-focused websites that turn visitors into customers — from first scroll to final click.",
    label: "Launch-ready websites",
  },
  {
    key: "admin",
    title: "Your website, with your own admin panel",
    text: "No more calling a developer to change a price. Every site we build comes with your own admin panel — edit pages, launch festive offers, publish blogs, manage reviews and see every lead from web, WhatsApp and Google in one inbox. Everything in one place, from your phone, no code.",
    label: "Your own admin panel",
  },
  {
    key: "app",
    title: "Web applications built around your business",
    text: "Custom platforms, dashboards and tools engineered around how your business actually works.",
    label: "Custom web apps",
  },
  {
    key: "marketing",
    title: "Digital marketing that attracts the right audience",
    text: "SEO, performance and content marketing that put you in front of people who are ready to buy.",
    label: "Audience engines",
  },
  {
    key: "brand",
    title: "Design that makes brands memorable",
    text: "Identity, UI and UX that look sharp, feel effortless and stay with people long after they leave.",
    label: "Brand & interface design",
  },
  {
    key: "growth",
    title: "Growth strategies built for results",
    text: "Data-led roadmaps that connect your brand, product and marketing into one engine for growth.",
    label: "Growth roadmaps",
  },
];

export const TEAM = [
  { name: "Mansi Dobhal", linkedin: "https://www.linkedin.com/in/mansi-dobhal-5a7785191" },
];

export const FOOTER = {
  blurb:
    "GTM Sage is a digital growth and technology company. We build websites, web apps and marketing engines that help businesses stand out and grow.",
  services: [
    { label: "Google Business Profile", href: "/services#google-business-profile" },
    { label: "Website Development", href: "/services#website-development" },
    { label: "SEO & GEO", href: "/services#seo-geo" },
    { label: "SEO Marketing", href: "/services#seo-marketing" },
    { label: "Lead Generation", href: "/services#lead-generation" },
    { label: "Chat Automation", href: "/services#chat-automation" },
  ],
  // Placeholder contact details — replace before launch.
  contact: [
    { label: "hello@gtmsage.com", href: "mailto:hello@gtmsage.com" },
    { label: "Book a discovery call", href: "/contact" },
    { label: "Remote-first · Working worldwide", href: "/contact" },
  ],
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/mansi-dobhal-5a7785191" }],
};

// WhatsApp number: country code + number, digits only.
export const WHATSAPP = {
  number: "917037571129",
  message: "Hi GTM Sage, I'd like to discuss a project.",
};

export const CHATBOT = {
  title: "GTM Sage Assistant",
  greeting: "Hi! 👋 I'm the GTM Sage assistant. What are you looking to build or grow?",
  topics: [
    { label: "Websites", reply: "We design and build fast, SEO-ready websites and e-commerce stores that turn visitors into customers." },
    { label: "Web apps", reply: "We build custom web applications — portals, dashboards and SaaS products — around how your business works." },
    { label: "UI/UX & branding", reply: "From research and wireframes to full design systems and brand identity, we make products look sharp and feel simple." },
    { label: "SEO & marketing", reply: "SEO, digital, growth and performance marketing — all focused on measurable results you can trace to revenue." },
    { label: "Automation", reply: "We automate workflows and connect your tools so your team spends less time on busywork." },
  ],
  fallback: "Thanks for your message! A GTM Sage team member will follow up — or you can continue right now on WhatsApp.",
};

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;
