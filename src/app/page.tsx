"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  baPmShowcaseItems,
  uxuiShowcaseItems,
  devShowcaseItems,
  allWorkItems,
} from "@/data/mockData";
import ShowcaseCard from "@/components/ShowcaseCard";
import WorkGridItem from "@/components/WorkGridItem";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import Reveal from "@/components/Reveal";

type SkillFilter = "all" | "uxui" | "dev";

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Home() {
  const { pick } = useLanguage();
  const [skillFilter, setSkillFilter] = useState<SkillFilter>("all");
  const [showAllArchive, setShowAllArchive] = useState(false);

  const featuredReferenceItems =
    skillFilter === "all"
      ? [...uxuiShowcaseItems, ...devShowcaseItems]
      : skillFilter === "uxui"
        ? uxuiShowcaseItems
        : devShowcaseItems;

  const filteredArchive = allWorkItems
    .filter((item) => {
      if (skillFilter === "all") return true;
      if (skillFilter === "uxui") return item.discipline === "UX/UI";
      return item.discipline === "Web & Dev";
    })
    .sort((a, b) => Number(b.year) - Number(a.year));

  const visibleArchive = showAllArchive ? filteredArchive : filteredArchive.slice(0, 10);

  return (
    <div className="min-h-screen text-foreground">
      {/* ─── 1. MINIMAL MASTHEAD / HERO ─── */}
      <section className="border-b border-border">
        <div className="mx-auto flex min-h-[68vh] max-w-6xl flex-col justify-between px-5 py-16 md:px-8 md:py-24">
          <div />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
            }}
            className="max-w-3xl space-y-6"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
            >
              {pick(siteCopy.hero.role)}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.1]"
            >
              {siteCopy.hero.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {pick(siteCopy.hero.intro)}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#ba-pm-work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-background transition-opacity hover:opacity-85"
              >
                {pick(siteCopy.hero.ctaPrimary)}
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
              >
                {pick(siteCopy.hero.ctaSecondary)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="flex items-center justify-between pt-12">
            <a
              href="#ba-pm-work"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>{pick(siteCopy.hero.scroll)}</span>
              <ArrowDown className="h-3 w-3" />
            </a>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Bangkok, TH
            </span>
          </div>
        </div>
      </section>

      {/* ─── 2. BA & PM SHOWCASE (3 READY-TO-FILL WORK PAGES) ─── */}
      <section id="ba-pm-work" className="border-b border-border py-20 md:py-24">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.work.baPmEyebrow)}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {pick(siteCopy.work.baPmHeading)}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pick(siteCopy.work.baPmSubheading)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {baPmShowcaseItems.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 0.12} className="h-full">
                  <ShowcaseCard item={item} index={idx} />
                </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── 3. SKILL REFERENCE: UX/UI DESIGN & DEVELOPMENT ─── */}
      <section id="skill-reference" className="py-20 md:py-24">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {pick(siteCopy.work.skillRefEyebrow)}
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {pick(siteCopy.work.skillRefHeading)}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pick(siteCopy.work.skillRefSubheading)}
              </p>
            </div>

            {/* Discipline Filter */}
            <div className="inline-flex w-fit items-center rounded-full border border-border bg-card p-1">
              {(
                [
                  { id: "all", label: siteCopy.work.filterAll },
                  { id: "uxui", label: siteCopy.work.filterUxUi },
                  { id: "dev", label: siteCopy.work.filterDev },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSkillFilter(tab.id);
                    setShowAllArchive(false);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    skillFilter === tab.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pick(tab.label)}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Case Study Cards (UX/UI + Dev Template) */}
          {featuredReferenceItems.length > 0 && (
          <div className="mb-16">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.work.featuredReferenceTitle)}
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredReferenceItems.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 0.12} className="h-full">
                  <ShowcaseCard item={item} index={idx} />
                </Reveal>
              ))}
            </div>
          </div>
          )}

          {/* Minimal Project & Website Archive */}
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {pick(siteCopy.work.archiveTitle)}
              </p>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {filteredArchive.length} {pick(siteCopy.work.projectsCount)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
              {visibleArchive.map((item, idx) => (
                <WorkGridItem key={`${item.title}-${idx}`} {...item} />
              ))}
            </div>

            {filteredArchive.length > 10 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllArchive((prev) => !prev)}
                  className="rounded-full border border-border px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {showAllArchive
                    ? `Show Fewer`
                    : `Show All (${filteredArchive.length})`}
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
