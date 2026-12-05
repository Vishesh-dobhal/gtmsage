"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ArrowUp, X, RotateCcw } from "lucide-react";
import { LogoMark } from "./ui/Logo";
import { CHATBOT, WHATSAPP } from "@/lib/content";

// Set to true to bring the chatbot launcher + panel back.
const ENABLE_CHATBOT = false;

const E = [0.22, 1, 0.36, 1];
const WA_URL = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;

function WhatsAppGlyph({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function Avatar() {
  return (
    <span className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lilac text-black">
      <LogoMark className="h-[18px] w-[18px]" />
    </span>
  );
}

/** Same bubble language as the hero + service phones: violet = us, dark grey = visitor. */
function Message({ from, children }) {
  const bot = from === "bot";
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ transformOrigin: bot ? "bottom left" : "bottom right" }}
      className={`flex items-end gap-2 ${bot ? "justify-start" : "justify-end"}`}
    >
      {bot && <Avatar />}
      <div
        className={`max-w-[80%] px-4 py-3 text-[0.93rem] leading-snug ${
          bot
            ? "rounded-[20px] rounded-bl-md bg-brand-600 text-black"
            : "rounded-[20px] rounded-br-md bg-white/12 text-white"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

/** Buttons that live inside a violet bubble, like "Learn more / Register now" in the reference demo. */
function ButtonBubble({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
      style={{ transformOrigin: "bottom left" }}
      className="flex items-end gap-2"
    >
      <span className="w-8 shrink-0" />
      <div className="w-[82%] rounded-[20px] rounded-bl-md bg-brand-600 p-2.5 text-black">
        {title && <p className="px-2 pb-2.5 pt-1 text-[0.93rem] leading-snug">{title}</p>}
        <div className="space-y-2">{children}</div>
      </div>
    </motion.div>
  );
}

const bubbleBtn =
  "block w-full rounded-xl bg-black/10 px-3 py-3 text-center text-[0.9rem] font-medium text-black transition-all duration-300 hover:bg-black hover:text-white active:scale-[0.98]";

function ChatPanel({ onClose }) {
  const [thread, setThread] = useState([]); // {from, text, cta?}
  const [typing, setTyping] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const [draft, setDraft] = useState("");
  const bodyRef = useRef(null);

  // scripted opening: greeting, then the topic buttons
  useEffect(() => {
    const t1 = setTimeout(() => setThread([{ from: "bot", text: CHATBOT.greeting }]), 250);
    const t2 = setTimeout(() => setShowTopics(true), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [thread, typing, showTopics]);

  const ask = (text, reply) => {
    setShowTopics(false);
    setThread((m) => [...m, { from: "user", text }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setThread((m) => [...m, { from: "bot", text: reply, cta: true }]);
    }, 900);
  };

  const submit = (e) => {
    e.preventDefault();
    const t = draft.trim();
    if (!t) return;
    setDraft("");
    ask(t, CHATBOT.fallback);
  };

  const restart = () => {
    setThread([{ from: "bot", text: "No problem — what else can I help with?" }]);
    setShowTopics(true);
  };

  return (
    <motion.div
      role="dialog"
      aria-label={CHATBOT.title}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.9 }}
      transition={{ duration: 0.45, ease: E }}
      style={{ transformOrigin: "bottom right" }}
      className="doodle relative mb-3 flex h-[min(560px,calc(100svh-200px))] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[28px] bg-[#000000] text-white shadow-[0_30px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
    >
      {/* soft violet glow, same as the hero */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.35),transparent)]" />

      {/* header */}
      <div className="relative flex items-center gap-3 px-5 pb-4 pt-5">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-lilac text-black">
          <LogoMark className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <p className="font-brand text-[1.25rem] font-extrabold leading-none tracking-[-0.03em]">GTM Sage</p>
          <p className="mt-1.5 flex items-center gap-2 text-[0.75rem] uppercase tracking-wide text-white/60">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-lilac/70" />
              <span className="relative h-2 w-2 rounded-full bg-lilac" />
            </span>
            Replies instantly
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <X size={20} />
        </button>
      </div>

      {/* messages */}
      <div ref={bodyRef} className="no-scrollbar relative flex flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4 pt-1">
        {thread.map((m, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Message from={m.from}>{m.text}</Message>
            {m.cta && i === thread.length - 1 && !typing && (
              <ButtonBubble>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`${bubbleBtn} flex items-center justify-center gap-2`}>
                  <WhatsAppGlyph className="h-4 w-4" /> Continue on WhatsApp
                </a>
                <a href="#contact" onClick={onClose} className={bubbleBtn}>
                  Start a project
                </a>
                <button type="button" onClick={restart} className={`${bubbleBtn} flex items-center justify-center gap-2`}>
                  <RotateCcw size={14} /> Ask something else
                </button>
              </ButtonBubble>
            )}
          </div>
        ))}

        {typing && (
          <div className="flex items-end gap-2">
            <Avatar />
            <div className="flex gap-1.5 rounded-[20px] rounded-bl-md bg-brand-600 px-4 py-3.5">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-2 w-2 rounded-full bg-black/60"
                  animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }}
                />
              ))}
            </div>
          </div>
        )}

        {showTopics && !typing && (
          <ButtonBubble title="Pick a topic to get started 👇">
            {CHATBOT.topics.map((t) => (
              <button key={t.label} type="button" onClick={() => ask(t.label, t.reply)} className={bubbleBtn}>
                {t.label}
              </button>
            ))}
          </ButtonBubble>
        )}
      </div>

      {/* composer */}
      <form onSubmit={submit} className="relative flex items-center gap-2 px-4 pb-4 pt-1">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type your message…"
          aria-label="Message"
          className="h-12 flex-1 rounded-full bg-white/10 px-5 text-[0.93rem] text-white outline-none ring-1 ring-white/10 transition placeholder:text-white/40 focus:bg-white/15 focus:ring-brand-400"
        />
        <button
          type="submit"
          aria-label="Send"
          className="grid h-12 w-12 place-items-center rounded-full bg-lilac text-ink transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95"
        >
          <ArrowUp size={20} strokeWidth={2.4} />
        </button>
      </form>
    </motion.div>
  );
}

/** Floating WhatsApp + chatbot launchers, bottom-right. */
export default function ChatWidgets() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);

  // friendly nudge bubble next to the launcher (like the hero's chat bubbles)
  useEffect(() => {
    if (!ENABLE_CHATBOT) return;
    const show = setTimeout(() => setTeaser(true), 5000);
    const hide = setTimeout(() => setTeaser(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6">
      {ENABLE_CHATBOT && <AnimatePresence>{open && <ChatPanel onClose={() => setOpen(false)} />}</AnimatePresence>}

      <AnimatePresence>
        {ENABLE_CHATBOT && teaser && !open && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-3 max-w-[230px] rounded-[20px] rounded-br-md bg-brand-600 px-4 py-3 text-left text-[0.9rem] leading-snug text-black shadow-[0_14px_40px_rgba(47,227,122,0.45)]"
          >
            Hi 👋 Need help with a website, app or marketing?
            <span className="mt-2 block rounded-lg bg-black/10 py-2 text-center text-[0.82rem] font-medium">Chat with us</span>
          </motion.button>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-2.5 sm:gap-3">
        {ENABLE_CHATBOT && (
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close chat assistant" : "Open chat assistant"}
          aria-expanded={open}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="group relative grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-black shadow-[0_10px_30px_rgba(47,227,122,0.5)] sm:h-14 sm:w-14"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "bot"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X size={26} /> : <Bot size={28} />}
            </motion.span>
          </AnimatePresence>
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[0.8rem] text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
            Ask our assistant
          </span>
        </motion.button>

        )}

        {/* whatsapp */}
        <motion.a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="group relative grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] sm:h-14 sm:w-14"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-600/40 [animation-duration:2.6s] motion-reduce:hidden" />
          <WhatsAppGlyph className="relative h-6 w-6 sm:h-7 sm:w-7" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[0.8rem] text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
            Chat on WhatsApp
          </span>
        </motion.a>
      </div>
    </div>
  );
}
