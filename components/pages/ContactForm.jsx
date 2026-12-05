"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { E } from "@/components/services/fx";

const SERVICES = ["Website", "Google presence", "Local SEO", "Chat automation", "Not sure yet"];

const field =
  "w-full rounded-xl bg-white px-4 py-3 font-body text-[0.95rem] text-black outline-none ring-1 ring-black/15 transition placeholder:text-black/35 focus:ring-2 focus:ring-black";
const label = "mb-1.5 block font-body text-[12px] uppercase tracking-[0.08em] text-[#52525b]";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const next = {};
    if (!data.name?.trim()) next.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) next.email = "Enter a valid email";
    if (!data.message?.trim() || data.message.trim().length < 10) next.message = "Tell us a little more (10+ characters)";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setMessage("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <motion.div
      id="contact-form"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.35, ease: E }}
      className="mt-10 w-full max-w-[820px] rounded-[2rem] bg-white p-5 text-left shadow-[0_30px_80px_rgba(0,0,0,0.10)] ring-1 ring-black/10 sm:p-8"
    >
      {status === "sent" ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center" role="status">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[#2FE37A]">
            <CheckCircle2 size={28} />
          </span>
          <h2 className="font-heading text-2xl font-medium">Message sent. Thank you!</h2>
          <p className="max-w-[380px] font-body text-[0.95rem] text-[#52525b]">
            We’ll reply within one working day with a clear plan.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-2 font-body text-[13px] uppercase tracking-[0.08em] underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          <h2 className="font-heading text-xl font-medium sm:col-span-2 sm:text-2xl">Send us a message</h2>

          <div>
            <label htmlFor="cf-name" className={label}>Name</label>
            <input id="cf-name" name="name" autoComplete="name" placeholder="Your name" className={field} aria-invalid={!!errors.name} />
            {errors.name && <p className="mt-1 text-[12px] text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>Email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-[12px] text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="cf-company" className={label}>Business (optional)</label>
            <input id="cf-company" name="company" autoComplete="organization" placeholder="Business name" className={field} />
          </div>
          <div>
            <label htmlFor="cf-service" className={label}>I’m interested in</label>
            <select id="cf-service" name="service" defaultValue={SERVICES[0]} className={field}>
              {SERVICES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-message" className={label}>Message</label>
            <textarea id="cf-message" name="message" rows={5} placeholder="Tell us about your business and goals" className={`${field} resize-y`} aria-invalid={!!errors.message} />
            {errors.message && <p className="mt-1 text-[12px] text-red-600">{errors.message}</p>}
          </div>
          {/* honeypot: real users never see or fill this */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#2FE37A] px-7 font-body text-[15px] font-medium text-black transition-colors duration-300 hover:bg-black hover:text-white disabled:opacity-60"
            >
              {status === "sending" ? (
                <>Sending <Loader2 size={17} className="animate-spin" /></>
              ) : (
                <>Send message <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></>
              )}
            </button>
            {status === "error" && (
              <p role="alert" className="font-body text-[13px] text-red-600">{message}</p>
            )}
          </div>
        </form>
      )}
    </motion.div>
  );
}
