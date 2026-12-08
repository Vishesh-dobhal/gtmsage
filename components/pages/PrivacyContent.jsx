"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Globe, Mail } from "lucide-react";
import { E } from "@/components/services/fx";

/* Fill-ins for the placeholders in the supplied copy — edit here. */
const EFFECTIVE_DATE = "December 9, 2026";
const WEBSITE = "gtmsage.vercel.app";
const EMAIL = "hello@gtmsage.com";

const mail = (
  <a href={`mailto:${EMAIL}`} className="font-medium text-black underline decoration-[#2FE37A] decoration-2 underline-offset-4">
    {EMAIL}
  </a>
);

const INTRO =
  "GTM Sage (“we,” “our,” or “us”) respects your privacy and is committed to protecting the personal data you share with us. This Privacy Policy explains how we collect, use, store, and safeguard information when you visit our website, interact with our automated messaging tools, or engage our digital growth services—including website development, Search Engine Optimization (SEO), Generative Engine Optimization (GEO), reputation management, and omnichannel chat automation.";

const collect = [
  ["Contact & Inquiry Details", "Name, business name, email address, phone number, website URL, and project requirements submitted through contact forms, strategy call bookings, or direct inquiries."],
  ["Omnichannel Messaging & Chat Data", "Messages, inquiry transcripts, preferences, and contact identifiers shared when interacting with our web chat or connected messaging platforms (such as WhatsApp)."],
  ["Client Account & Service Data", "Business profile details, local directory listings, analytics access credentials, and customer review workflows provided by business clients to deliver SEO, GEO, website, and reputation management services."],
  ["Technical & Usage Data", "IP address, browser type, device information, referring pages, and interaction metrics collected automatically via cookies and analytics tools to ensure website performance and security."],
];

const uses = [
  ["Service Delivery & Onboarding", "Scoping, building, and managing conversion-focused websites, SEO/GEO campaigns, and local search profiles."],
  ["Omnichannel Lead Automation", "Responding to inquiries, qualifying leads, scheduling consultations, and sending automated follow-ups across web and messaging channels."],
  ["Reputation Management", "Facilitating review requests, monitoring public business listings, and reporting brand sentiment for client businesses."],
  ["Platform Security & Analytics", "Monitoring site speed, diagnosing technical issues, preventing spam or abuse, and improving user experience."],
];

const SECTIONS = [
  {
    id: "collect",
    title: "Information We Collect",
    body: (
      <>
        <p>Depending on how you interact with GTM Sage, we may collect the following categories of information:</p>
        <ul className="mt-5 grid gap-3">
          {collect.map(([t, d]) => (
            <li key={t} className="rounded-2xl bg-black/[0.04] p-5 ring-1 ring-black/5">
              <p className="font-heading text-[1.05rem] font-medium text-black">{t}</p>
              <p className="mt-1.5">{d}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "use",
    title: "How We Use Information",
    body: (
      <>
        <p>We process collected data strictly for legitimate business and service-delivery purposes:</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {uses.map(([t, d]) => (
            <li key={t} className="rounded-2xl bg-black p-5 text-white/75">
              <p className="font-heading text-[1.05rem] font-medium text-[#2FE37A]">{t}</p>
              <p className="mt-1.5">{d}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "client-data",
    title: "Client Data vs. End-User Data",
    body: (
      <p>
        When GTM Sage provides website hosting, chat automation, or reputation management tools to a business client, that
        client acts as the data controller for their own customers’ inquiries and reviews, while GTM Sage acts as a service
        provider processing data strictly on the client’s instructions.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies & Tracking Technologies",
    body: (
      <p>
        Our website uses essential cookies for core site functionality and analytics cookies to understand visitor traffic and
        page engagement. You can control or disable cookies through your browser settings, though certain interactive features
        may be affected.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Data Sharing & Third-Party Processors",
    body: (
      <p>
        We do not sell, rent, or trade personal data. We share information only with trusted infrastructure and service partners
        necessary to operate our solutions—such as cloud hosting providers, messaging APIs, analytics platforms, and
        search/listing management tools—under strict confidentiality and data protection obligations, or when required by
        applicable law.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data Retention & Security",
    body: (
      <p>
        We retain personal and inquiry data only for as long as necessary to fulfill the purposes outlined in this policy,
        maintain active client engagements, or comply with legal and accounting requirements. We implement industry-standard
        administrative and technical safeguards—including encrypted connections (HTTPS/TLS) and role-based access controls—to
        protect data against unauthorized access or disclosure.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your Privacy Rights",
    body: (
      <p>
        Depending on your jurisdiction, you may have the right to request access to the personal data we hold about you, ask for
        corrections or deletion, withdraw consent for automated follow-up communications, or object to certain processing
        activities. To exercise any of these rights, contact us at {mail}.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Updates & Contact Information",
    body: (
      <p>
        We may update this Privacy Policy periodically to reflect changes in our services or legal requirements. Any revisions
        will be posted on this page with an updated effective date. For privacy questions or data requests, reach out to GTM
        Sage at {mail}.
      </p>
    ),
  },
];

function useActive(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = SECTIONS.map((s) => s.id);

export default function PrivacyContent() {
  const active = useActive(ids);
  return (
    <>
      {/* ── header ── */}
      <section className="relative isolate overflow-hidden bg-white pb-16 pt-36 md:pb-20 md:pt-44">
        <motion.span
          aria-hidden="true"
          className="absolute -right-24 top-20 -z-10 h-[360px] w-[360px] rounded-full border-[3px] border-[#2FE37A]"
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute -left-24 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.4),transparent)]"
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mx-auto w-full max-w-[1100px] px-5 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: E }}
            className="tag-pill"
          >
            <span className="tag-pill__dot animate-pulse" />
            Legal & compliance
          </motion.p>
          <h1 className="mt-6 font-heading text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.035em]" aria-label="Privacy Policy">
            <span className="block overflow-hidden pb-[0.1em]" aria-hidden="true">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.15, ease: E }}
              >
                Privacy Policy
              </motion.span>
            </span>
          </h1>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.7, ease: E }}
            className="mt-4 block h-[3px] w-24 origin-left rounded-full bg-[#2FE37A]"
          />
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: E }}
            className="mt-8 flex flex-wrap gap-2.5 font-body text-[0.85rem]"
          >
            {[
              [Calendar, `Effective: ${EFFECTIVE_DATE}`],
              [Globe, WEBSITE],
              [Mail, EMAIL],
            ].map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-2 rounded-full bg-black/[0.05] px-4 py-2 ring-1 ring-black/10">
                <Icon size={15} className="text-black/60" /> {t}
              </li>
            ))}
          </motion.ul>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: E }}
            className="mt-8 max-w-[820px] font-body text-[1.05rem] leading-relaxed text-[#52525b]"
          >
            {INTRO}
          </motion.p>
        </div>
      </section>

      {/* ── body ── */}
      <section className="bg-white pb-28">
        <div className="mx-auto grid w-full max-w-[1100px] gap-12 px-5 md:px-10 lg:grid-cols-[250px_1fr]">
          <nav aria-label="Policy sections" className="hidden lg:block">
            <ol className="sticky top-28 space-y-1 border-l border-black/10">
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-px flex items-center gap-3 border-l-2 py-2 pl-4 font-body text-[0.9rem] transition-colors duration-300 ${
                      active === s.id ? "border-[#2FE37A] font-medium text-black" : "border-transparent text-black/45 hover:text-black"
                    }`}
                  >
                    <span className="text-[12px] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-6">
            {SECTIONS.map((s, i) => (
              <motion.section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-h`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: E }}
                className="scroll-mt-28 rounded-[1.75rem] p-7 ring-1 ring-black/10 md:p-9"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2FE37A] font-heading text-[1rem] font-medium">
                    {i + 1}
                  </span>
                  <h2 id={`${s.id}-h`} className="font-heading text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h2>
                </div>
                <div className="mt-5 font-body text-[1rem] leading-relaxed text-[#52525b]">{s.body}</div>
              </motion.section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
