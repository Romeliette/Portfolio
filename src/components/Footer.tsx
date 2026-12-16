"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { baPmShowcaseItems, uxuiShowcaseItems, devShowcaseItems } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import LogoMark from "@/components/LogoMark";
import { scrollHomeToTop } from "@/components/SmoothScroll";

export default function Footer() {
  const { pick } = useLanguage();

  return (
    <footer className="border-t border-border bg-background/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          {/* 1. Brand & Positioning */}
          <div className="flex flex-col gap-4">
            <Link href="/" onClick={scrollHomeToTop} className="flex items-center gap-3 w-fit">
              <LogoMark className="h-11 w-11 shrink-0" />
              <span className="flex flex-col">
                <span className="font-display text-xl font-bold leading-tight tracking-tight text-foreground">
                  Mui
                </span>
                <span className="text-xs text-muted-foreground">Mintada Phuangminthada</span>
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed text-muted-foreground max-w-[230px]">
              {pick(siteCopy.footer.tagline)}
            </p>
          </div>

          {/* 2. BA / PM Track */}
          <div className="flex flex-col gap-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.footer.focusCol)}
            </p>
            <ul className="flex flex-col gap-2.5">
              {baPmShowcaseItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/showcase/${item.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    <span className="line-clamp-1">{pick(item.title)}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Skill Reference */}
          <div className="flex flex-col gap-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.footer.referenceCol)}
            </p>
            <ul className="flex flex-col gap-2.5">
              {[...uxuiShowcaseItems, ...devShowcaseItems].map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/showcase/${item.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    <span className="line-clamp-1">{pick(item.title)}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Connect */}
          <div className="flex flex-col gap-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.footer.connectCol)}
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="https://www.linkedin.com/in/mintada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  {pick(siteCopy.nav.resume)}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:mintada.phuangminthada@gmail.com"
                  className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  mintada.phuangminthada@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+66863080940"
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  (+66) 86-308-0940
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} Mintada Phuangminthada. {pick(siteCopy.footer.rights)}
          </p>
          <p className="font-mono text-[11px] text-muted-foreground">
            Business Analyst → Project Manager
          </p>
        </div>
      </div>
    </footer>
  );
}
