"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import type { ShowcaseCaseStudy } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";

interface ShowcaseCardProps {
  item: ShowcaseCaseStudy;
  index: number;
}

export default function ShowcaseCard({ item, index }: ShowcaseCardProps) {
  const { pick } = useLanguage();
  const isTemplate = Boolean(item.isPlaceholder);

  return (
    <Link
      href={`/showcase/${item.id}`}
      className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-card/50 transition-[transform,border-color,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-foreground/30 hover:bg-card hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]"
    >
      {/* Visual Cover: Image for published UX/UI, or clean editorial blueprint cover for BA/PM placeholders */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted/40">
        {item.image ? (
          <Image
            src={item.image}
            alt={pick(item.title)}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <FileText className="h-3 w-3" />
                {pick(isTemplate ? siteCopy.work.templateBadge : siteCopy.work.publishedBadge)}
              </span>
            </div>

            {/* Minimal structural artifact tags preview */}
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {pick(siteCopy.showcase.artifactsLabel)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(item.artifacts ?? item.tools.slice(0, 3)).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-background/80 px-2.5 py-1 font-mono text-[10px] text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Body — crisp, high-readability editorial layout */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {pick(item.category)}
            </span>
            {item.year && (
              <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                {item.year}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold tracking-tight text-foreground leading-snug group-hover:underline underline-offset-4 decoration-foreground/30">
            {pick(item.title)}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {pick(item.description)}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/80">
            {isTemplate ? pick(siteCopy.work.openTemplate) : pick(siteCopy.work.viewCaseStudy)}
          </span>
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-foreground" />
        </div>
      </div>
    </Link>
  );
}
