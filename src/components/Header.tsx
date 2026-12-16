"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Mail } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage, LANGUAGE_SWITCH_ENABLED } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import LogoMark from "@/components/LogoMark";
import { scrollHomeToTop } from "@/components/SmoothScroll";

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, pick } = useLanguage();

  const isWorkActive = pathname === "/" || pathname.startsWith("/showcase");
  const isAboutActive = pathname === "/about";
  const isContactActive = pathname === "/contact";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        {/* Left Navigation — inspired by minimal editorial layout */}
        <nav className="flex items-center gap-5 md:gap-7" aria-label="Primary">
          <Link
            href="/"
            className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
              isWorkActive
                ? "text-foreground font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {pick(siteCopy.nav.work)}
          </Link>
          <Link
            href="/about"
            className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
              isAboutActive
                ? "text-foreground font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {pick(siteCopy.nav.about)}
          </Link>
          <Link
            href="/contact"
            className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
              isContactActive
                ? "text-foreground font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {pick(siteCopy.nav.contact)}
          </Link>
        </nav>

        {/* Center Brand Mark */}
        <Link
          href="/"
          onClick={scrollHomeToTop}
          className="flex items-center gap-2"
          aria-label="Mui — home"
        >
          <LogoMark className="h-9 w-9" />
        </Link>

        {/* Right Controls: Language, Theme, Social */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language switcher (hidden while LANGUAGE_SWITCH_ENABLED is false) */}
          {LANGUAGE_SWITCH_ENABLED && (
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Toggle language"
            >
              <span className={lang === "en" ? "text-foreground font-bold" : "opacity-50"}>EN</span>
              <span className="opacity-30">/</span>
              <span className={lang === "th" ? "text-foreground font-bold" : "opacity-50"}>TH</span>
            </button>
          )}

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          {/* Minimal social links */}
          <div className="hidden sm:flex items-center gap-1.5 pl-1 border-l border-border">
            <a
              href="https://www.linkedin.com/in/mintada"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="mailto:mintada.phuangminthada@gmail.com"
              aria-label="Email"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
