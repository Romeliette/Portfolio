"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguage, type LocalizedText } from "@/context/LanguageContext";
import { siteCopy } from "@/data/translations";
import Reveal from "@/components/Reveal";

interface ExperienceItem {
  role: LocalizedText;
  org: string;
  period: LocalizedText;
  summary: LocalizedText;
}

interface InterestItem {
  title: LocalizedText;
  note: LocalizedText;
}

const experiences: ExperienceItem[] = [
  {
    role: {
      en: "B.S. in Computer Science · GPA 3.11",
      th: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ · เกรดเฉลี่ย 3.11",
    },
    org: "Chulalongkorn University",
    period: { en: "Graduated 2026", th: "จบปี 2026" },
    summary: {
      en: "Computer Science foundation in software engineering and programming, used to work fluently with development teams.",
      th: "พื้นฐานวิทยาการคอมพิวเตอร์ด้านวิศวกรรมซอฟต์แวร์และการเขียนโปรแกรม ใช้สื่อสารและทำงานร่วมกับทีมพัฒนา",
    },
  },
  {
    role: {
      en: "Business Analyst",
      th: "Business Analyst",
    },
    org: "PTT Digital Solutions Company Limited",
    period: { en: "Jul 2026 – Present", th: "ก.ค. 2026 – ปัจจุบัน" },
    summary: {
      en: "EDC Mobile receipt printing (requirements through specification), UAT support for Thais Help Thais Plus fuel co-payment, and end-to-end delivery of POS Oil promotion freebies across 2,000+ branches.",
      th: "งานพิมพ์ใบเสร็จบน EDC Mobile (Requirements ถึง Specification), สนับสนุน UAT โครงการไทยช่วยไทยพลัสร่วมจ่ายค่าน้ำมัน และส่งมอบโปรโมชันของแถมบน POS Oil ตั้งแต่ต้นจนจบที่สาขากว่า 2,000 แห่ง",
    },
  },
  {
    role: {
      en: "Assistant Project Manager",
      th: "Assistant Project Manager",
    },
    org: "Medical Wellness",
    period: { en: "Dec 2025 – Jan 2026", th: "ธ.ค. 2025 – ม.ค. 2026" },
    summary: {
      en: "Designed UX/UI for a digital wellness platform, created user flows and prototypes, defined product requirements with stakeholders, and supported design documentation and project coordination.",
      th: "ออกแบบ UX/UI สำหรับแพลตฟอร์มสุขภาพดิจิทัล สร้าง User Flow และ Prototype กำหนดความต้องการของผลิตภัณฑ์ร่วมกับผู้มีส่วนได้ส่วนเสีย และสนับสนุนเอกสารการออกแบบกับการประสานงานโปรเจกต์",
    },
  },
  {
    role: {
      en: "UX/UI Designer",
      th: "UX/UI Designer",
    },
    org: "PIITWEB",
    period: { en: "Jun 2025 – Nov 2025", th: "มิ.ย. 2025 – พ.ย. 2025" },
    summary: {
      en: "Designed websites for startups, SMEs, and personal brands. Built reusable design systems and UI components, turned client requirements into implementation-ready designs, and delivered 4+ websites a month.",
      th: "ออกแบบเว็บไซต์ให้สตาร์ทอัพ SME และแบรนด์ส่วนตัว สร้าง Design System และ UI Component ที่ใช้ซ้ำได้ แปลงความต้องการของลูกค้าเป็นแบบที่พร้อมพัฒนา และส่งมอบเว็บไซต์มากกว่า 4 เว็บต่อเดือน",
    },
  },
  {
    role: {
      en: "Project Coordinator",
      th: "Project Coordinator",
    },
    org: "Chula Student Wellness",
    period: { en: "Aug 2024 – Sep 2025", th: "ส.ค. 2024 – ก.ย. 2025" },
    summary: {
      en: "Coordinated an 8-member cross-functional team. Gathered requirements, designed user flows and prototypes, managed tasks and delivery, and aligned stakeholders with developers.",
      th: "ประสานทีมข้ามสายงาน 8 คน เก็บ Requirement ออกแบบ User Flow และ Prototype บริหารงานและการส่งมอบ และจัดให้ผู้มีส่วนได้ส่วนเสียกับทีมพัฒนาเข้าใจตรงกัน",
    },
  },
];

const skillGroups = [
  {
    title: { en: "Business Analysis", th: "Business Analysis" },
    items: [
      "Requirement Gathering & Specification",
      "User Flow Design",
      "Business Process Analysis",
      "Stakeholder Management",
    ],
  },
  {
    title: { en: "Testing & Delivery", th: "Testing & Delivery" },
    items: [
      "Test Case Design",
      "Manual QA (SIT)",
      "UAT & Pilot Support",
      "Post-Go-Live Support",
      "Project Coordination",
    ],
  },
  {
    title: { en: "Design & Technical", th: "Design & Technical" },
    items: [
      "UX/UI Design & Prototyping",
      "Software Engineering & Programming",
      "Data Analysis",
      "Thai (Native)",
      "English (Working Proficiency)",
    ],
  },
];

const interests: InterestItem[] = [
  {
    title: { en: "Formula 1 Racing", th: "Formula 1 Racing" },
    note: {
      en: "Fascinated by strategy under pressure — pit-wall telemetry, split-second trade-offs, and how engineering and teamwork win races.",
      th: "ชอบเรื่องกลยุทธ์และการตัดสินใจภายใต้ความกดดัน การอ่านข้อมูล Telemetry และการประสานงานของทีมที่ส่งผลต่อชัยชนะ",
    },
  },
  {
    title: { en: "Gaming & Systems", th: "Gaming & Systems" },
    note: {
      en: "Drawn to complex game mechanics, clear HUD feedback, and how players naturally learn rules without friction.",
      th: "สนใจระบบกลไกในเกม การออกแบบ HUD/UX ที่ทำให้ผู้เล่นเข้าใจกติกาและตัดสินใจได้ทันทีโดยไม่ติดขัด",
    },
  },
  {
    title: { en: "Anime & Storytelling", th: "Anime & Storytelling" },
    note: {
      en: "Appreciates thoughtful pacing, world-building, and visual clarity that makes complex narratives feel effortless.",
      th: "ชอบการเล่าเรื่องที่มีจังหวะชัดเจน การวางโครงสร้างโลกและตัวละครที่ทำให้เรื่องซับซ้อนเข้าใจง่าย",
    },
  },
  {
    title: { en: "Minimal Typography", th: "Minimal Typography" },
    note: {
      en: "Believes clean hierarchy and calm whitespace make both interfaces and business documents far easier to act on.",
      th: "เชื่อว่าการจัดลำดับตัวอักษรและพื้นที่ว่างที่ดี ช่วยให้ทั้งหน้าเว็บและเอกสารธุรกิจอ่านง่ายและตัดสินใจได้เร็วขึ้น",
    },
  },
];

export default function AboutPage() {
  const { pick } = useLanguage();

  return (
    <div className="min-h-screen text-foreground pb-24">
      {/* ─── 1. INTRO & PERSONALITY ─── */}
      <section className="border-b border-border py-16 md:py-24">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-8 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {pick(siteCopy.about.eyebrow)}
              </p>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.08]">
                {pick(siteCopy.about.headlinePrefix)}{" "}
                <span className="text-muted-foreground font-normal">
                  {pick(siteCopy.about.headlineSuffix)}
                </span>
              </h1>

              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl max-w-2xl">
                {pick(siteCopy.about.bioPrimary)}
              </p>

              <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">
                {pick(siteCopy.about.bioSecondary)}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-background transition-opacity hover:opacity-85"
                >
                  {pick(siteCopy.nav.resume)}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/#ba-pm-work"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
                >
                  {pick(siteCopy.nav.work)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Portrait */}
            <div className="md:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border border-border bg-muted/30 md:ml-auto">
                <Image
                  src="/images/profile.jpg"
                  alt="Mintada Phuangminthada"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── 3. EXPERIENCE & EDUCATION ─── */}
      <section className="border-b border-border py-20">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.about.experienceEyebrow)}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {pick(siteCopy.about.experienceTitle)}
            </h2>
          </div>

          <div className="divide-y divide-border border-t border-border">
            {experiences.map((exp) => (
              <div
                key={exp.org}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {pick(exp.period)}
                  </p>
                  <p className="mt-1 text-base font-semibold text-foreground">{exp.org}</p>
                </div>
                <div className="md:col-span-8 space-y-2">
                  <h3 className="text-base font-medium text-foreground">{pick(exp.role)}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pick(exp.summary)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── 4. SKILLS TOOLKIT ─── */}
      <section className="border-b border-border py-20">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.about.skillsEyebrow)}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {pick(siteCopy.about.skillsTitle)}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title.en} className="rounded-xl border border-border bg-card/40 p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground mb-4">
                  {pick(group.title)}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── 5. OUTSIDE OF WORK (PERSONALITY) ─── */}
      <section className="pt-20">
        <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {pick(siteCopy.about.personalityEyebrow)}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {pick(siteCopy.about.personalityTitle)}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {interests.map((item) => (
              <div key={item.title.en} className="rounded-xl border border-border bg-card/40 p-6">
                <h3 className="text-base font-semibold text-foreground">
                  {pick(item.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pick(item.note)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
