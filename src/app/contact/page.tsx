"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useLanguage, type LocalizedText } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import Reveal from "@/components/Reveal";

const EMAIL = "mintada.phuangminthada@gmail.com";

interface Message {
  id: number;
  from: "her" | "me";
  /** Either a localized copy line, or text the visitor typed. */
  text: LocalizedText | string;
}

const intro: LocalizedText[] = [
  siteCopy.contact.msg1,
  siteCopy.contact.msg2,
  siteCopy.contact.msg3,
];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function ContactPage() {
  const { pick, lang } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [time, setTime] = useState("");
  const idRef = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const busy = useRef(false);

  const push = (from: Message["from"], text: Message["text"]) =>
    setMessages((m) => [...m, { id: idRef.current++, from, text }]);

  // Play the greeting once, with a typing indicator before each bubble.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      busy.current = true;
      await wait(500);
      setTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
      for (const line of intro) {
        if (cancelled) return;
        setTyping(true);
        await wait(900);
        if (cancelled) return;
        setTyping(false);
        push("her", line);
        await wait(250);
      }
      busy.current = false;
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the newest bubble in view.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Auto-grow the composer.
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 96)}px`;
  }, [draft]);

  const send = async () => {
    const text = draft.trim();
    if (!text || busy.current) return;
    busy.current = true;
    setDraft("");
    push("me", text);

    // Easter egg: answer in the chat only, without opening the mail app.
    if (text.toLowerCase() === "kuy") {
      for (const reply of ["?", "bobo putang inamo"]) {
        await wait(250);
        setTyping(true);
        await wait(900);
        setTyping(false);
        push("her", reply);
      }
      busy.current = false;
      return;
    }

    await wait(500);
    setTyping(true);
    await wait(1100);
    setTyping(false);
    push("her", siteCopy.contact.replyThanks);
    await wait(500);

    // No third-party service: hand the message to the visitor's own mail app.
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      pick(siteCopy.contact.mailSubject),
    )}&body=${encodeURIComponent(text)}`;
    window.location.href = href;

    await wait(1500);
    push("her", siteCopy.contact.replyFallback);
    busy.current = false;
  };

  // Group consecutive messages from the same sender, like iMessage.
  const groups: { from: Message["from"]; items: Message[] }[] = [];
  for (const m of messages) {
    const last = groups[groups.length - 1];
    if (last && last.from === m.from) last.items.push(m);
    else groups.push({ from: m.from, items: [m] });
  }

  const render = (t: Message["text"]) => (typeof t === "string" ? t : pick(t));

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col justify-center px-5 py-16 text-foreground md:py-24">
      <Reveal className="text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          {pick(siteCopy.contact.title)}
        </h1>
        <p className="mt-1 text-base text-muted-foreground">{pick(siteCopy.contact.subtitle)}</p>
      </Reveal>

      <Reveal delay={0.12} className="mx-auto mt-10 w-full max-w-[402px]">
        <section
          aria-label="Message Mintada"
          className="relative h-[524px] overflow-hidden rounded-[20px] border border-border bg-card shadow-[0_12px_33px_-18px_rgba(16,54,99,0.35)]"
        >
          {/* Header */}
          <div className="absolute inset-x-0 top-0 z-10 flex h-[104px] flex-col items-center justify-center gap-1.5 border-b border-border bg-card/80 backdrop-blur-xl">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-border">
              <Image
                src="/images/profile.jpg"
                alt=""
                fill
                sizes="48px"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <p className="text-[11px] leading-tight text-foreground">
              {lang === "th" ? "มินธดา" : "Mintada"}
            </p>
          </div>

          {/* Thread */}
          <div
            ref={bodyRef}
            data-lenis-prevent
            aria-live="polite"
            className="absolute inset-0 flex flex-col overflow-y-auto px-4 pb-[84px] pt-[116px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <p className="self-center py-2 text-[11px] text-muted-foreground">
              <b className="font-semibold">{pick(siteCopy.contact.today)}</b> {time}
            </p>

            {groups.map((g) => (
              <div
                key={g.items[0].id}
                className={`mt-3 flex flex-col gap-1 ${g.from === "me" ? "items-end" : "items-start"}`}
              >
                {g.items.map((m, i) => (
                  <p
                    key={m.id}
                    style={{ animation: "bubble-pop 0.45s cubic-bezier(0.34,1.56,0.64,1) both" }}
                    className={`max-w-[300px] whitespace-pre-wrap break-words rounded-[18px] px-3 py-[7px] text-[15px] leading-[1.3] ${
                      g.from === "me"
                        ? "origin-bottom-right bg-[#0a84ff] text-white"
                        : "origin-bottom-left bg-muted text-foreground"
                    } ${i === g.items.length - 1 ? (g.from === "me" ? "rounded-br-[6px]" : "rounded-bl-[6px]") : ""}`}
                  >
                    {render(m.text)}
                  </p>
                ))}
              </div>
            ))}

            {typing && (
              <div className="mt-2 flex w-max items-center gap-1 rounded-[18px] rounded-bl-[6px] bg-muted px-3.5 py-3">
                {[0, 1, 2].map((d) => (
                  <i
                    key={d}
                    style={{ animation: "typing-dot 1.2s ease-in-out infinite", animationDelay: `${d * 0.15}s` }}
                    className="h-2 w-2 rounded-full bg-muted-foreground/70"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="absolute inset-x-0 bottom-0 z-10 flex items-end gap-2 bg-card/80 px-3 pb-4 pt-3 backdrop-blur-xl"
          >
            <label className="relative flex min-h-[38px] flex-1 items-center rounded-[19px] border border-border bg-background/70">
              <span className="sr-only">{pick(siteCopy.contact.placeholder)}</span>
              <textarea
                ref={taRef}
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={pick(siteCopy.contact.placeholder)}
                className="max-h-24 min-w-0 flex-1 resize-none bg-transparent py-2 pl-3.5 pr-10 text-[15px] leading-[1.3] text-foreground outline-none placeholder:text-muted-foreground/60"
              />
              <button
                type="submit"
                aria-label={pick(siteCopy.contact.send)}
                disabled={!draft.trim()}
                className={`absolute bottom-[5px] right-[5px] grid h-7 w-7 place-items-center rounded-full bg-[#0a84ff] text-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  draft.trim() ? "scale-100 opacity-100" : "pointer-events-none scale-0 opacity-0"
                }`}
              >
                <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </label>
          </form>
        </section>
      </Reveal>
    </div>
  );
}
