"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ShowcaseCaseStudy } from "@/data/mockData";
import { useLanguage, type LocalizedText } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import Reveal from "@/components/Reveal";
import ShowcaseCard from "@/components/ShowcaseCard";

interface ShowcaseDetailViewProps {
  item: ShowcaseCaseStudy;
  nextItem?: ShowcaseCaseStudy;
  moreItems?: ShowcaseCaseStudy[];
}

interface DocSection {
  id: string;
  tab: LocalizedText;
  paragraphs: LocalizedText[];
  bullets: LocalizedText[];
  /** Shown as a dashed "to be filled" note when a section has no content yet. */
  prompt?: LocalizedText;
}

type Slot = "full" | "half";

/**
 * Where image slots sit, by section position:
 * after section 1 → one wide, 2 → one wide, 3 → two side-by-side + one wide.
 * Images fill these in order; empty slots render a labelled placeholder.
 */
const MEDIA_PLAN: Slot[][] = [["full"], ["full"], ["half", "half", "full"]];

const compact = <T,>(list: (T | undefined)[]) => list.filter((v): v is T => Boolean(v));

function buildSections(item: ShowcaseCaseStudy): DocSection[] {
  const overview: DocSection = {
    id: "overview",
    tab: siteCopy.showcase.tabOverview,
    paragraphs: compact([item.overview ?? item.description]),
    bullets: [],
  };

  // Structured BA / PM entries bring their own sections.
  if (item.templateSections?.length) {
    return [
      overview,
      ...item.templateSections.map((sec, i) => ({
        id: `s${i}`,
        tab: sec.label,
        paragraphs: compact([sec.content]),
        bullets: sec.bullets ?? [],
        prompt: sec.prompt,
      })),
    ];
  }

  const groups: [string, LocalizedText, (LocalizedText | undefined)[]][] = [
    ["s0", siteCopy.showcase.tabChallenges, [item.problem, item.challenges]],
    ["s1", siteCopy.showcase.tabWhatIDid, [item.research, item.designProcess, item.solution]],
    ["s2", siteCopy.showcase.tabOutcome, [item.outcome]],
  ];

  return [
    overview,
    ...groups
      .map(([id, tab, parts]) => ({ id, tab, paragraphs: compact(parts), bullets: [] }))
      .filter((g) => g.paragraphs.length > 0),
  ];
}

export default function ShowcaseDetailView({ item, nextItem, moreItems = [] }: ShowcaseDetailViewProps) {
  const { pick } = useLanguage();
  const sections = buildSections(item);
  const [active, setActive] = useState(sections[0]?.id ?? "overview");

  // Images in reading order; hero first, no duplicates.
  const pictures = Array.from(
    new Set(compact([item.heroImage ?? item.image, ...(item.images ?? [])])),
  );

  // Highlight the tab of the section currently on screen.
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  const meta: { label: string; value: string }[] = [
    { label: pick(siteCopy.showcase.roleLabel), value: pick(item.role) },
    { label: pick(siteCopy.showcase.durationLabel), value: pick(item.duration) },
    { label: pick(siteCopy.showcase.toolsLabel), value: item.tools.join(", ") },
    ...(item.year ? [{ label: pick(siteCopy.showcase.yearLabel), value: item.year }] : []),
  ].filter((m) => m.value.trim() !== "");

  const links = [
    item.websiteUrl && { href: item.websiteUrl, label: siteCopy.showcase.visitWebsite },
    item.figmaUrl && { href: item.figmaUrl, label: siteCopy.showcase.viewFigma },
    item.githubUrl && { href: item.githubUrl, label: siteCopy.showcase.viewGithub },
  ].filter(Boolean) as { href: string; label: LocalizedText }[];

  return (
    <article className="min-h-screen pb-20 text-foreground">
      {/* ─── BACK ─── */}
      <div className="mx-auto max-w-[1400px] px-5 pt-8 md:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          {pick(siteCopy.showcase.backToWork)}
        </Link>
      </div>

      {/* ─── PROJECT TITLE + LINKS ─── */}
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-5 pb-10 pt-10 text-center md:pt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {pick(item.category)}
        </p>
        <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {pick(item.title)}
        </h1>
        {links.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2.5">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-85 ${
                  i === 0
                    ? "bg-foreground text-background"
                    : "border border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {pick(l.label)}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </Reveal>

      {/* ─── BROWSER-STYLE CASE STUDY WINDOW ─── */}
      <Reveal delay={0.1} className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="rounded-2xl border border-border bg-card/60 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.3)]">
          {/* Chrome: traffic lights, section tabs, title */}
          <div className="sticky top-16 z-30 flex h-12 items-center gap-4 rounded-t-2xl border-b border-border bg-card/90 px-4 backdrop-blur-md">
            <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            </div>
            <nav
              aria-label="Case study sections"
              className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={active === s.id}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs transition-colors duration-300 ${
                    active === s.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pick(s.tab)}
                </a>
              ))}
            </nav>
            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:block">
              {pick(siteCopy.showcase.windowTitle)}
            </span>
          </div>

          {/* Document */}
          <div className="mx-auto max-w-6xl space-y-16 px-6 py-12 md:px-12 md:py-20">
            {sections.map((sec, i) => {
              const plan = MEDIA_PLAN[i] ?? [];
              // Derived from position, not a running counter, so re-renders give the same result.
              const start = MEDIA_PLAN.slice(0, i).flat().length;
              return (
                <div key={sec.id} className="space-y-12">
                  <Reveal>
                    <section id={sec.id} className="scroll-mt-32 max-w-3xl space-y-5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        <small className="tabular-nums">{i + 1}</small>
                        {pick(sec.tab)}
                      </span>

                      {sec.paragraphs.map((p, k) => (
                        <p
                          key={k}
                          className={
                            i === 0 && k === 0
                              ? "text-lg leading-relaxed text-foreground sm:text-xl"
                              : "text-base leading-[1.85] text-foreground/85"
                          }
                        >
                          {pick(p)}
                        </p>
                      ))}

                      {sec.bullets.length > 0 && (
                        <ul className="space-y-2.5">
                          {sec.bullets.map((b, k) => (
                            <li key={k} className="flex gap-2.5 text-base leading-relaxed text-foreground/85">
                              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                              <span>{pick(b)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.paragraphs.length === 0 && sec.bullets.length === 0 && sec.prompt && (
                        <div className="rounded-lg border border-dashed border-border bg-card/40 p-5">
                          <p className="text-sm leading-relaxed text-muted-foreground">{pick(sec.prompt)}</p>
                          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                            — {pick(siteCopy.showcase.awaitingContent)}
                          </p>
                        </div>
                      )}

                      {/* Overview: quick facts */}
                      {i === 0 && (
                        <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-sm">
                          {meta.map((m) => (
                            <li key={m.label}>
                              <span className="mr-1.5 text-muted-foreground">{m.label}:</span>
                              {m.value}
                            </li>
                          ))}
                        </ul>
                      )}

                      {i === 0 && item.baPmRelevance && (
                        <div className="rounded-xl border border-border bg-background/60 p-5">
                          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                            {pick(siteCopy.showcase.baPmBridgeLabel)}
                          </p>
                          <p className="text-sm leading-relaxed text-foreground/90">{pick(item.baPmRelevance)}</p>
                        </div>
                      )}
                    </section>
                  </Reveal>

                  {plan.length > 0 && (
                    <MediaGroup
                      slots={plan}
                      images={pictures.slice(start, start + plan.length)}
                      aspect={item.imageAspect}
                      alt={pick(item.title)}
                      placeholder={pick(siteCopy.showcase.imagePlaceholder)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* ─── MORE WORKS ─── */}
      {moreItems.length > 0 && (
        <section className="mx-auto mt-24 max-w-[1400px] px-5 md:px-8">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {pick(siteCopy.showcase.moreWorks)}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreItems.map((m, idx) => (
              <Reveal key={m.id} delay={idx * 0.1} className="h-full">
                <ShowcaseCard item={m} index={idx} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ─── BOTTOM NAV ─── */}
      <nav className="mx-auto mt-16 flex max-w-[1400px] items-center justify-between border-t border-border px-5 pt-8 md:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          {pick(siteCopy.showcase.allProjects)}
        </Link>

        {nextItem && (
          <Link
            href={`/showcase/${nextItem.id}`}
            className="group inline-flex items-center gap-2 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="max-w-[200px] truncate sm:max-w-xs">
              {pick(siteCopy.showcase.nextProject)}: {pick(nextItem.title)}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </nav>
    </article>
  );
}

/** A run of image slots: "half" slots pair up side by side, "full" ones span the width. */
function MediaGroup({
  slots,
  images,
  aspect,
  alt,
  placeholder,
}: {
  slots: Slot[];
  images: string[];
  aspect?: string;
  alt: string;
  placeholder: string;
}) {
  const rows: Slot[][] = [];
  for (const s of slots) {
    const last = rows[rows.length - 1];
    if (s === "half" && last && last[0] === "half" && last.length < 2) last.push(s);
    else rows.push([s]);
  }

  return (
    <div className="space-y-4">
      {rows.map((row, r) => (
        <Reveal key={r}>
          <div className={row[0] === "half" ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : ""}>
            {row.map((slot, k) => (
              <MediaSlot key={k} slot={slot} src={images[rows.slice(0, r).flat().length + k]} aspect={aspect} alt={alt} placeholder={placeholder} />
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function MediaSlot({
  slot,
  src,
  aspect,
  alt,
  placeholder,
}: {
  slot: Slot;
  src?: string;
  aspect?: string;
  alt: string;
  placeholder: string;
}) {
  const ratio = slot === "full" ? "aspect-[16/10]" : "aspect-[4/3]";
  return (
    <div className={`relative ${ratio} w-full overflow-hidden rounded-xl border border-border ${src ? "bg-muted/30" : "border-dashed bg-muted/40"}`}
      style={src && aspect ? { aspectRatio: aspect } : undefined}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={slot === "full" ? "(max-width: 1400px) 100vw, 1150px" : "(max-width: 640px) 100vw, 560px"}
          unoptimized
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
            {placeholder}
          </span>
        </div>
      )}
    </div>
  );
}
