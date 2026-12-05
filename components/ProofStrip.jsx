import { ArrowRight } from "lucide-react";
import { PROOF } from "@/lib/content";

function Item({ tag, text }) {
  return (
    <a
      href="#services"
      className="group flex w-[min(78vw,430px)] shrink-0 items-center gap-4 pr-12"
    >
      <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-2xl bg-brand-100 font-brand text-xl font-extrabold text-black transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
        {tag[0]}
      </span>
      <span className="min-w-0">
        <span className="flex items-baseline gap-2">
          <span className="rounded-md bg-brand-50 px-1.5 py-0.5 font-body text-[0.85rem] font-medium">{tag}</span>
        </span>
        <span className="mt-1 block text-[0.92rem] leading-snug text-ink/80">{text}</span>
        <span className="mt-1 inline-flex items-center gap-1.5 text-[0.85rem] text-ink/50 transition-colors group-hover:text-black">
          Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </span>
    </a>
  );
}

export default function ProofStrip() {
  const row = PROOF.map((p) => <Item key={p.tag} {...p} />);
  return (
    <div className="flex items-stretch border-b border-brand-900/10 bg-white">
      <div className="flex w-[44%] min-w-[170px] max-w-[400px] shrink-0 items-center border-r border-brand-900/10 px-5 py-6 md:px-8">
        <p className="flex items-start gap-2.5 font-brand text-[0.95rem] font-extrabold uppercase leading-[1.2] tracking-[-0.01em] sm:text-[1.15rem]">
          <span className="[text-wrap:balance]">
            Built for founders,
            <br className="hidden sm:block" /> marketers &amp; brands
          </span>
        </p>
      </div>
      <div className="marquee min-w-0 flex-1 overflow-hidden py-6">
        <div className="marquee-track" style={{ "--marquee-speed": "55s" }}>
          <div className="flex pl-8">{row}</div>
          <div className="flex pl-8" aria-hidden="true">{row}</div>
        </div>
      </div>
    </div>
  );
}
