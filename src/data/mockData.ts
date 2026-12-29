import type { LocalizedText } from "@/context/LanguageContext";

export type CaseStudyTrack = "ba-pm" | "uxui" | "dev";

export interface TemplateSection {
  number: string;
  label: LocalizedText;
  prompt: LocalizedText;
  /** Fill this property when real project content is ready */
  content?: LocalizedText;
  bullets?: LocalizedText[];
}

export interface ShowcaseCaseStudy {
  id: string;
  track: CaseStudyTrack;
  isPlaceholder?: boolean;
  /** Hide from listings (home, footer) while the project is in progress. */
  hidden?: boolean;
  /** Page generated from an archive entry (kept out of the featured lists). */
  fromArchive?: boolean;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  duration: LocalizedText;
  year?: string;
  tools: string[];
  artifacts?: string[];
  image?: string;
  heroImage?: string;
  images?: string[];
  /** CSS aspect-ratio for detail-page images that must not be cropped (e.g. posters). */
  imageAspect?: string;
  websiteUrl?: string;
  figmaUrl?: string;
  githubUrl?: string;
  /** Structured sections for BA/PM ready-to-fill templates */
  templateSections?: TemplateSection[];
  /** Existing UX/UI case study fields */
  overview?: LocalizedText;
  problem?: LocalizedText;
  research?: LocalizedText;
  designProcess?: LocalizedText;
  solution?: LocalizedText;
  outcome?: LocalizedText;
  challenges?: LocalizedText;
  /** Explains how this past UX/UI or Dev work supports BA/PM capabilities */
  baPmRelevance?: LocalizedText;
}

export interface ArchiveWorkItem {
  /** Hide from the archive list without deleting the entry. */
  hidden?: boolean;
  title: string;
  type: string;
  discipline: "UX/UI" | "Web & Dev";
  url: string;
  year: string;
  /** Use an existing case study page instead of generating one. */
  caseStudyId?: string;
}

/** An archive entry as shown in the list, with the id of its detail page. */
export type ArchiveListItem = ArchiveWorkItem & { id: string };

/**
 * ─────────────────────────────────────────────────────────────────────
 * 1. BA CASE STUDIES — PTT Digital Solutions (from resume)
 * ─────────────────────────────────────────────────────────────────────
 */
const baPmAllItems: ShowcaseCaseStudy[] = [
  {
    id: "edc-mobile-receipt-printing",
    hidden: true,
    track: "ba-pm",
    title: {
      en: "EDC Mobile — Receipt Printing",
      th: "EDC Mobile — การพิมพ์ใบเสร็จ",
    },
    category: {
      en: "Business Analysis · PTT Digital Solutions",
      th: "Business Analysis · PTT Digital Solutions",
    },
    description: {
      en: "Gathered business requirements and wrote requirement specifications and user flows for receipt printing on EDC Mobile. Scope runs from requirements through specification; development is pending an EDC provider change.",
      th: "เก็บความต้องการทางธุรกิจ และเขียน Requirement Specification กับ User Flow สำหรับฟีเจอร์พิมพ์ใบเสร็จบน EDC Mobile ขอบเขตงานอยู่ที่ Requirements ถึง Specification โดยการพัฒนารอการเปลี่ยนผู้ให้บริการ EDC",
    },
    role: {
      en: "Business Analyst",
      th: "Business Analyst",
    },
    duration: {
      en: "Jul 2026 – Present",
      th: "ก.ค. 2026 – ปัจจุบัน",
    },
    year: "2026",
    tools: ["Requirement Specification", "User Flows", "Requirements Gathering"],
    artifacts: ["Requirement Specification", "User Flows"],
    templateSections: [
      {
        number: "01",
        label: { en: "Scope", th: "ขอบเขตงาน" },
        prompt: {
          en: "State the delivery scope for this feature.",
          th: "ระบุขอบเขตการส่งมอบของฟีเจอร์นี้",
        },
        content: {
          en: "Requirements through specification. Development is pending an EDC provider change.",
          th: "ตั้งแต่การเก็บ Requirements จนถึง Specification การพัฒนาอยู่ระหว่างรอการเปลี่ยนผู้ให้บริการ EDC",
        },
      },
      {
        number: "02",
        label: { en: "What I Did", th: "สิ่งที่รับผิดชอบ" },
        prompt: {
          en: "Describe the analysis work delivered.",
          th: "อธิบายงานวิเคราะห์ที่ส่งมอบ",
        },
        bullets: [
          {
            en: "Gathered business requirements for the receipt printing feature on EDC Mobile.",
            th: "เก็บความต้องการทางธุรกิจสำหรับฟีเจอร์พิมพ์ใบเสร็จบน EDC Mobile",
          },
          {
            en: "Wrote detailed requirement specifications and user flows.",
            th: "เขียน Requirement Specification และ User Flow อย่างละเอียด",
          },
        ],
      },
    ],
  },
  {
    id: "thais-help-thais-plus",
    hidden: true,
    track: "ba-pm",
    title: {
      en: "Thais Help Thais Plus — Fuel Co-Payment",
      th: "ไทยช่วยไทยพลัส — โครงการร่วมจ่ายค่าน้ำมัน",
    },
    category: {
      en: "UAT Support · PTT Digital Solutions",
      th: "UAT Support · PTT Digital Solutions",
    },
    description: {
      en: "Supported UAT for the fuel co-payment program by coordinating test activities, verifying results, and following up on defects with the development team. Pilot and go-live are pending government policy.",
      th: "สนับสนุน UAT ของโครงการร่วมจ่ายค่าน้ำมัน โดยประสานกิจกรรมการทดสอบ ตรวจผล และติดตามข้อบกพร่องกับทีมพัฒนา ช่วง Pilot และ Go-Live รอตามนโยบายภาครัฐ",
    },
    role: {
      en: "Business Analyst",
      th: "Business Analyst",
    },
    duration: {
      en: "Jul 2026 – Present",
      th: "ก.ค. 2026 – ปัจจุบัน",
    },
    year: "2026",
    tools: ["UAT Coordination", "Defect Follow-up", "Test Result Verification"],
    artifacts: ["UAT Support", "Defect Follow-up"],
    templateSections: [
      {
        number: "01",
        label: { en: "Scope", th: "ขอบเขตงาน" },
        prompt: {
          en: "State the delivery scope for this program.",
          th: "ระบุขอบเขตงานของโครงการนี้",
        },
        content: {
          en: "UAT support. Pilot and go-live are pending government policy.",
          th: "สนับสนุนการทดสอบ UAT ช่วง Pilot และ Go-Live รอตามนโยบายภาครัฐ",
        },
      },
      {
        number: "02",
        label: { en: "What I Did", th: "สิ่งที่รับผิดชอบ" },
        prompt: {
          en: "Describe the UAT support delivered.",
          th: "อธิบายงานสนับสนุน UAT",
        },
        bullets: [
          {
            en: "Supported UAT by coordinating test activities.",
            th: "สนับสนุน UAT โดยประสานกิจกรรมการทดสอบ",
          },
          {
            en: "Verified test results and followed up on defects with the development team.",
            th: "ตรวจผลทดสอบ และติดตามข้อบกพร่องกับทีมพัฒนา",
          },
        ],
      },
    ],
  },
  {
    id: "pos-oil-promotion-freebies",
    track: "ba-pm",
    title: {
      en: "Promotion Freebies — POS Oil Enhancement",
      th: "โปรโมชันของแถม — การปรับปรุงระบบ POS Oil",
    },
    category: {
      en: "End-to-End Delivery · PTT Digital Solutions",
      th: "End-to-End Delivery · PTT Digital Solutions",
    },
    description: {
      en: "End-to-end ownership of a POS Oil enhancement for dynamic discount and freebie campaigns, from requirements through test cases, SIT, UAT, pilot, and post-go-live support. Deployed to 2,000+ branches across Thailand.",
      th: "รับผิดชอบตั้งแต่ต้นจนจบในการปรับปรุงระบบ POS Oil ให้รองรับแคมเปญส่วนลดและของแถมแบบไดนามิก ตั้งแต่ Requirements, Test Cases, SIT, UAT, Pilot จนถึงการสนับสนุนหลัง Go-Live ติดตั้งแล้วที่สาขากว่า 2,000 แห่งทั่วประเทศ",
    },
    role: {
      en: "Business Analyst",
      th: "Business Analyst",
    },
    duration: {
      en: "Jul 2026 – Present",
      th: "ก.ค. 2026 – ปัจจุบัน",
    },
    year: "2026",
    tools: ["Requirement Specification", "User Flows", "Test Cases", "SIT", "UAT", "Pilot Support"],
    artifacts: ["Requirement Specification", "User Flows", "SIT Test Cases", "UAT & Pilot Support"],
    images: ["/images/promo-freebies-1.jpg", "/images/promo-freebies-2.jpg"],
    imageAspect: "1240 / 802",
    templateSections: [
      {
        number: "01",
        label: { en: "Scope", th: "ขอบเขตงาน" },
        prompt: {
          en: "State the end-to-end delivery scope.",
          th: "ระบุขอบเขตงานตั้งแต่ต้นจนจบ",
        },
        content: {
          en: "Requirements, test cases, SIT, UAT, pilot, and post-go-live support for a major POS Oil enhancement. The change enables dynamic promotional campaigns for discounts and freebies, and was deployed to 2,000+ branches across Thailand.",
          th: "ตั้งแต่ Requirements, Test Cases, SIT, UAT, Pilot จนถึงการสนับสนุนหลัง Go-Live สำหรับการปรับปรุงระบบ POS Oil ครั้งใหญ่ ระบบรองรับแคมเปญส่วนลดและของแถมแบบไดนามิก และติดตั้งแล้วที่สาขากว่า 2,000 แห่งทั่วประเทศ",
        },
      },
      {
        number: "02",
        label: { en: "What I Did", th: "สิ่งที่รับผิดชอบ" },
        prompt: {
          en: "Describe the analysis, testing, and rollout support.",
          th: "อธิบายงานวิเคราะห์ การทดสอบ และการสนับสนุนการเปิดใช้งาน",
        },
        bullets: [
          {
            en: "Bridged business goals and technical execution by writing detailed requirement specifications and clear user flows.",
            th: "เชื่อมเป้าหมายทางธุรกิจกับการทำงานเชิงเทคนิค ด้วยการเขียน Requirement Specification และ User Flow ที่ชัดเจน",
          },
          {
            en: "Joined during active development to run requirement alignment meetings, and designed and executed SIT test cases before deployment.",
            th: "เข้าร่วมระหว่างช่วงพัฒนา เพื่อจัดประชุมจัดแนว Requirement และออกแบบรวมถึงรัน Test Case ใน SIT ก่อนนำระบบไปใช้งาน",
          },
          {
            en: "Supported UAT and the pilot, then provided post-go-live support through a successful rollout.",
            th: "สนับสนุนช่วง UAT และ Pilot แล้วดูแลต่อหลัง Go-Live จนเปิดใช้งานได้สำเร็จ",
          },
        ],
      },
    ],
  },
];

/**
 * ─────────────────────────────────────────────────────────────────────
 * 2. UX/UI CASE STUDIES (SKILL REFERENCE)
 *    Existing design case studies retained to demonstrate stakeholder
 *    research, workflow mapping, systems thinking, and product handoff.
 * ─────────────────────────────────────────────────────────────────────
 */
const uxuiAllItems: ShowcaseCaseStudy[] = [
  {
    id: "cusw-taskworkspace",
    track: "dev",
    title: {
      en: "Internal Task Workspace Platform",
      th: "แพลตฟอร์มจัดการงานภายใน (Chulalongkorn Student Wellness)",
    },
    category: {
      en: "UX Research & System Workflow · Skill Reference",
      th: "UX Research & Workflow · อ้างอิงทักษะ",
    },
    description: {
      en: "Conducted stakeholder interviews with doctors, nurses, and admins at Chulalongkorn Student Wellness to map internal workflows and design a centralized digital workspace.",
      th: "สัมภาษณ์ทีมแพทย์ พยาบาล และเจ้าหน้าที่ของ Chulalongkorn Student Wellness เพื่อวิเคราะห์ Workflow เดิมและออกแบบระบบจัดการงานส่วนกลาง",
    },
    image: "/images/cusw.webp",
    heroImage: "/images/cusw-hero.png",
    websiteUrl: "https://cusw-workspace.sa.chula.ac.th/login",
    figmaUrl:
      "https://www.figma.com/design/DOpiBf3OMF1NVwn69G07cY/CUSW-UX-UI?node-id=104-490&t=csqJG8zVVGgWB95w-1",
    role: { en: "Project Coordinator", th: "Project Coordinator" },
    duration: { en: "Aug 2024 – Sep 2025", th: "ส.ค. 2024 – ก.ย. 2025" },
    year: "2025",
    tools: ["Figma", "FigJam", "Service Blueprint", "Google Forms"],
    baPmRelevance: {
      en: "Coordinated an 8-member cross-functional team: gathered requirements, designed user flows and prototypes, managed tasks and delivery, and aligned stakeholders with developers.",
      th: "ประสานทีมข้ามสายงาน 8 คน เก็บ Requirement ออกแบบ User Flow และ Prototype บริหารงานและการส่งมอบ และจัดให้ผู้มีส่วนได้ส่วนเสียกับทีมพัฒนาเข้าใจตรงกัน",
    },
    overview: {
      en: "As Project Coordinator at Chulalongkorn Student Wellness (CUSW), I coordinated an 8-member team on a centralized workspace for tasks, medical-staff coordination, and student case records — gathering requirements and designing user flows and prototypes.",
      th: "ในบทบาท Project Coordinator ที่ Chulalongkorn Student Wellness (CUSW) ประสานทีม 8 คนเพื่อทำพื้นที่ทำงานส่วนกลางสำหรับจัดการงาน ประสานทีมแพทย์ และติดตามเคสนิสิต โดยเก็บ Requirement และออกแบบ User Flow กับ Prototype",
    },
    problem: {
      en: "The team relied on fragmented tools—spreadsheets, Line messages, and paper records—to manage daily tasks and patient coordination. This caused miscommunication, missed follow-ups, and inefficient workflows across departments.",
      th: "ทีมทำงานผ่านเครื่องมือที่กระจัดกระจาย ทั้งสเปรดชีต LINE และเอกสารกระดาษ ทำให้เกิดการสื่อสารคลาดเคลื่อน ติดตามเคสตกหล่น และทำงานซ้ำซ้อนข้ามแผนก",
    },
    research: {
      en: "Conducted in-depth interviews with 8 staff members including doctors, nurses, and admin. Mapped current workflows using FigJam service blueprints. Identified pain points: no centralized case tracking, no task ownership visibility, and difficulty onboarding new staff.",
      th: "สัมภาษณ์เชิงลึกบุคลากร 8 คน ทั้งแพทย์ พยาบาล และฝ่ายธุรการ พร้อมทำ Service Blueprint บน FigJam จนพบปัญหาหลัก: ไม่มีศูนย์กลางติดตามเคส ไม่เห็นผู้รับผิดชอบงาน และพนักงานใหม่เรียนรู้ระบบยาก",
    },
    designProcess: {
      en: "Created information architecture from scratch, built low-fidelity wireframes for core flows (task assignment, case tracking, report generation), ran two rounds of usability testing with real staff, and iterated based on feedback.",
      th: "วาง Information Architecture ใหม่ทั้งหมด สร้าง Wireframe สำหรับ Flow หลัก (มอบหมายงาน ติดตามเคส ออกรายงาน) และทดสอบ Usability Testing 2 รอบกับผู้ใช้งานจริง",
    },
    solution: {
      en: "Designed a clean, role-based workspace with a unified dashboard, task assignment system, case log viewer, and internal messaging. Simplified onboarding flow reduced time-to-productivity for new staff.",
      th: "ออกแบบระบบแบบ Role-based ที่มี Dashboard รวมศูนย์ ระบบมอบหมายงาน ประวัติเคส และช่องทางสื่อสารภายใน ช่วยลดระยะเวลาปรับตัวของเจ้าหน้าที่ใหม่",
    },
    outcome: {
      en: "Prototype approved by department heads. The platform reduced dependency on informal communication channels and provided a clear audit trail for each student case. Staff reported significantly improved workflow clarity.",
      th: "Prototype ได้รับการอนุมัติจากหัวหน้าฝ่าย ลดการพึ่งพาช่องทางแชทที่ไม่เป็นทางการ และมีประวัติติดตามงานที่ตรวจสอบได้ชัดเจน",
    },
    challenges: {
      en: "The existing workflow involved multiple stakeholders with different needs, making it difficult to design an interface that supported smooth collaboration while remaining simple and easy to use.",
      th: "กระบวนการทำงานเกี่ยวข้องกับผู้ใช้งานหลายบทบาทที่มีความต้องการต่างกัน จึงต้องจัดสมดุลระหว่างความครบถ้วนของข้อมูลและความเรียบง่ายในการใช้งาน",
    },
    images: [
      "/images/cusw-1.webp",
      "/images/cusw-2.webp",
      "/images/cusw-3.webp",
      "/images/cusw-4.webp",
      "/images/cusw-5.webp",
      "/images/cusw-6.webp",
    ],
  },
  {
    id: "piitweb",
    track: "uxui",
    title: {
      en: "PIITWEB — Multi-Client Web System",
      th: "PIITWEB — ระบบออกแบบเว็บไซต์สำหรับลูกค้า SME",
    },
    category: {
      en: "Product Design & Delivery · Skill Reference",
      th: "Product Design & Delivery · อ้างอิงทักษะ",
    },
    description: {
      en: "Translated startup client requirements into modular Figma design systems and reusable WordPress components, delivering 20+ websites under tight schedules.",
      th: "แปลงความต้องการของลูกค้า SME เป็น Modular Design System บน Figma เพื่อส่งต่อให้ทีมพัฒนา WordPress ได้อย่างรวดเร็ว กว่า 20 โปรเจกต์",
    },
    image: "/images/piitweb.webp",
    heroImage: "/images/piitweb.png",
    websiteUrl: "https://piitweb.com",
    role: { en: "UX/UI Designer", th: "UX/UI Designer" },
    duration: { en: "Jun 2025 – Nov 2025", th: "มิ.ย. 2025 – พ.ย. 2025" },
    year: "2025",
    tools: ["Figma", "WordPress", "Design Systems", "Adobe Illustrator"],
    baPmRelevance: {
      en: "Demonstrates PM-aligned habits: standardizing reusable systems to accelerate delivery (4+ sites/month), scoping client needs, and optimizing design-to-dev handoff.",
      th: "สะท้อนทักษะการบริหารส่งมอบงาน: การสร้างระบบเทมเพลตมาตรฐานเพื่อเพิ่มความเร็วในการส่งมอบ (4+ เว็บ/เดือน) การคุย Scope กับลูกค้า และการลดช่องว่างตอน Handoff ให้ทีม Dev",
    },
    overview: {
      en: "PIITWEB is a web design studio serving SME clients. I joined as the lead UX/UI designer, responsible for translating client visions into polished, developer-ready Figma designs across a wide range of industries.",
      th: "PIITWEB เป็นสตูดิโอรับทำเว็บไซต์สำหรับธุรกิจ SME โดยรับหน้าที่หลักในการแปลงวิสัยทัศน์ของลูกค้าให้เป็นแบบที่ชัดเจนและพร้อมพัฒนาบน WordPress",
    },
    problem: {
      en: "Each startup client had unique brand identities, business goals, and target audiences. Simultaneously, development timelines were tight and developers needed clean, consistent handoffs—making it hard to maintain quality at speed.",
      th: "ลูกค้าแต่ละรายมีโจทย์ธุรกิจและแบรนด์ต่างกัน ขณะที่เวลาพัฒนาจำกัด ทีม Dev ต้องการไฟล์ส่งมอบที่เป็นระบบเพื่อรักษาคุณภาพและความเร็วพร้อมกัน",
    },
    research: {
      en: "Conducted stakeholder interviews with business owners to understand goals, analyzed competitor websites in each client's niche, and reviewed common WordPress component libraries to understand implementation constraints.",
      th: "สัมภาษณ์เจ้าของธุรกิจเพื่อทำความเข้าใจเป้าหมาย วิเคราะห์คู่แข่งในแต่ละอุตสาหกรรม และศึกษาข้อจำกัดของ WordPress Component เพื่อให้แบบสร้างได้จริง",
    },
    designProcess: {
      en: "Created a modular design system in Figma with reusable section templates (hero, features, testimonials, CTA) that could be rapidly customized per brand. Used atomic design principles to keep components consistent yet flexible.",
      th: "สร้าง Modular Design System บน Figma ด้วย Section Template ที่นำกลับมาใช้ซ้ำและปรับตามแบรนด์ได้รวดเร็วตามหลัก Atomic Design",
    },
    solution: {
      en: "Built flexible design systems and reusable templates in Figma to standardize layouts, speed up handoff, and support easier WordPress implementation—allowing multiple websites to be delivered efficiently without sacrificing user experience.",
      th: "วางมาตรฐาน Layout และ Design System ทำให้ส่งต่องานให้ทีมพัฒนาได้ไวขึ้น และส่งมอบเว็บไซต์ได้สม่ำเสมอโดยไม่ลดทอนคุณภาพประสบการณ์ผู้ใช้",
    },
    outcome: {
      en: "Delivered 20+ website designs across industries including real estate, skincare, logistics, and entertainment. Design-to-development handoff time reduced significantly, with clients reporting high satisfaction with the final products.",
      th: "ส่งมอบเว็บไซต์มากกว่า 20 โปรเจกต์ครอบคลุมหลายอุตสาหกรรม (อสังหาฯ สกินแคร์ โลจิสติกส์ บันเทิง) ลดเวลา Handoff อย่างชัดเจน",
    },
    challenges: {
      en: "Each client had different branding needs and business goals, while development timelines were tight. It was challenging to maintain consistency and usability while ensuring the designs could be efficiently implemented in WordPress.",
      th: "ต้องสร้างสมดุลระหว่างความแตกต่างของแต่ละแบรนด์กับข้อจำกัดของเวลาและระบบ WordPress",
    },
    images: [
      "/images/piitweb-1.webp",
      "/images/piitweb-2.webp",
      "/images/piitweb-3.webp",
      "/images/piitweb-4.webp",
      "/images/piitweb-5.webp",
      "/images/piitweb-6.webp",
    ],
  },
  {
    id: "smovidya-election",
    track: "dev",
    title: {
      en: "Smovidya Election System",
      th: "ระบบเลือกตั้งสโมสรนิสิต (Smovidya Election System)",
    },
    category: {
      en: "Product & Process Design · Skill Reference",
      th: "Product & Process Design · อ้างอิงทักษะ",
    },
    description: {
      en: "Mapped end-to-end election processes and designed a mobile-first digital voting platform and admin results dashboard for Chulalongkorn student elections.",
      th: "วิเคราะห์กระบวนการเลือกตั้งตั้งแต่ต้นจนจบ และออกแบบระบบลงคะแนนออนไลน์พร้อม Dashboard สรุปผลแบบเรียลไทม์สำหรับคณะวิทยาศาสตร์ จุฬาฯ",
    },
    image: "/images/smovidya.webp",
    websiteUrl: "https://a9b11a35.smovidyaelection.pages.dev/",
    figmaUrl:
      "https://www.figma.com/design/2c0OqeITVS9wMcX7Xw6EPh/Smo-Election?node-id=0-1&t=xHyCPU30nMrssrnF-1",
    role: { en: "UX/UI Designer", th: "UX/UI Designer" },
    duration: { en: "1 month", th: "1 เดือน" },
    year: "2024",
    tools: ["Figma", "Adobe XD", "Process Mapping"],
    baPmRelevance: {
      en: "Demonstrates process digitization & stakeholder alignment: replacing manual paper/Google Form ballots with an auditable digital flow under a 1-month deadline.",
      th: "สะท้อนทักษะการแปลงกระบวนการทำงานเป็นดิจิทัล: เปลี่ยนระบบบัตรกระดาษ/Google Form เป็นระบบตรวจสอบได้จริงภายในกำหนดเวลา 1 เดือน",
    },
    overview: {
      en: "Smovidya is the annual student government election at Chulalongkorn University. The organization needed a digital platform to replace paper-based voting with a secure, transparent, and easy-to-use online system.",
      th: "โครงการระบบเลือกตั้งประจำปีของสโมสรนิสิต เพื่อเปลี่ยนจากการลงคะแนนด้วยกระดาษมาสู่ระบบออนไลน์ที่โปร่งใส ตรวจสอบได้ และใช้งานง่าย",
    },
    problem: {
      en: "Previous elections used paper ballots or basic Google Forms, which caused logistical problems: low participation, counting errors, and no real-time results visibility. Students and election committees needed a purpose-built tool.",
      th: "การเลือกตั้งเดิมใช้บัตรกระดาษหรือ Google Forms ซึ่งมีปัญหาจำนวนผู้มาใช้สิทธิ์น้อย นับคะแนนผิดพลาด และไม่สามารถดูผลเรียลไทม์ได้",
    },
    research: {
      en: "Interviewed election committee members to map the end-to-end process, from candidate registration to ballot counting. Benchmarked against civic tech platforms and university election systems from other institutions.",
      th: "สัมภาษณ์คณะกรรมการเลือกตั้งเพื่อจัดทำ Process ตั้งแต่การรับสมัครจนถึงการนับคะแนน พร้อมเปรียบเทียบระบบเลือกตั้งดิจิทัลอื่น ๆ",
    },
    designProcess: {
      en: "Defined three user flows: voter authentication → candidate browsing → vote submission. Designed a candidate profile page with standardized info cards. Created an admin dashboard for real-time result tracking and audit logging.",
      th: "กำหนด User Flow 3 ส่วนหลัก (ยืนยันตัวตน → ดูข้อมูลผู้สมัคร → ลงคะแนน) พร้อมออกแบบ Admin Dashboard สำหรับติดตามผลและตรวจสอบความถูกต้อง",
    },
    solution: {
      en: "Delivered a clean, mobile-first voting interface with candidate profiles, a one-tap voting mechanism, and a live results dashboard for the election committee. Built to handle thousands of concurrent voters.",
      th: "ส่งมอบระบบโหวตแบบ Mobile-first พร้อมโปรไฟล์ผู้สมัครและหน้า Dashboard สรุปผลทันที รองรับผู้ใช้งานพร้อมกันจำนวนมาก",
    },
    outcome: {
      en: "Voter participation increased significantly compared to previous years. The election committee reported zero counting errors and praised the real-time result dashboard. The system was recognized as a model for future university elections.",
      th: "จำนวนผู้มีสิทธิ์เข้าร่วมโหวตเพิ่มขึ้นอย่างชัดเจน ไม่มีข้อผิดพลาดในการนับคะแนน และถูกนำไปใช้เป็นต้นแบบในรุ่นถัดไป",
    },
    challenges: {
      en: "Communicating trust and legitimacy through UI was critical—students needed to feel confident their vote was secure. Balancing simplicity for voters with feature richness for admins was the key design tension.",
      th: "ความท้าทายคือการสร้างความน่าเชื่อถือให้กับผู้โหวต ควบคู่กับการทำระบบหลังบ้านที่ครบถ้วนสำหรับกรรมการ",
    },
    images: [
      "/images/smovidya-1.webp",
      "/images/smovidya-2.webp",
      "/images/smovidya-3.webp",
      "/images/smovidya-4.webp",
    ],
  },
];

/**
 * ─────────────────────────────────────────────────────────────────────
 * 3. DEV / TECHNICAL CASE STUDY SLOT (READY TO FILL)
 *    Add real software engineering / coding case studies here.
 * ─────────────────────────────────────────────────────────────────────
 */
const devAllItems: ShowcaseCaseStudy[] = [
  {
    id: "dev-technical-foundation",
    hidden: true,
    track: "dev",
    isPlaceholder: true,
    title: {
      en: "Software Engineering & Technical Builds",
      th: "ผลงานด้านพัฒนาซอฟต์แวร์และระบบ (Dev Skill Reference)",
    },
    category: {
      en: "Computer Science & Development · Template Ready",
      th: "Computer Science & Development · พื้นที่รอใส่ผลงาน",
    },
    description: {
      en: "Dedicated showcase space for Computer Science & software engineering projects (architecture, APIs, database modeling, frontend/backend builds) that ground technical feasibility in BA/PM work.",
      th: "พื้นที่สำหรับผลงานสาย Dev และวิทยาการคอมพิวเตอร์ (System Architecture, Database, Frontend/Backend) ที่ช่วยเสริมความเข้าใจเชิงเทคนิคในบทบาท BA/PM",
    },
    role: { en: "Developer / Technical Builder", th: "Developer / Technical Builder" },
    duration: { en: "2022 – 2026", th: "2022 – 2026" },
    year: "2026",
    tools: ["TypeScript", "Next.js", "React", "SQL / Database Design", "Git"],
    artifacts: ["System Architecture", "ER Diagram", "API Contract", "Source Repository"],
    baPmRelevance: {
      en: "Computer Science foundation enables fluent communication with engineering teams, realistic effort estimation, edge-case spotting, and technical trade-off analysis.",
      th: "พื้นฐาน Computer Science ช่วยให้สื่อสารกับทีม Dev ได้ตรงจุด ประเมินความซับซ้อนของงานได้แม่นยำ และมองเห็น Edge Case เชิงระบบได้ตั้งแต่ต้น",
    },
    templateSections: [
      {
        number: "01",
        label: { en: "System Overview & Tech Stack", th: "ภาพรวมระบบและเทคโนโลยีที่ใช้ (Tech Stack)" },
        prompt: {
          en: "Add your GitHub repository, problem solved, architecture diagram, and core tech stack.",
          th: "ใส่ลิงก์ GitHub, โจทย์ที่ระบบแก้ไข, สถาปัตยกรรมระบบ และ Tech Stack ที่ใช้พัฒนา",
        },
      },
      {
        number: "02",
        label: { en: "Data Modeling & Engineering Decisions", th: "การออกแบบข้อมูลและการตัดสินใจเชิงเทคนิค" },
        prompt: {
          en: "Document database schema, API design, performance considerations, or testing setup.",
          th: "สรุปการออกแบบ Database, API, การจัดการประสิทธิภาพ หรือการทดสอบระบบ",
        },
      },
      {
        number: "03",
        label: { en: "How This Strengthens BA / PM Work", th: "ความเชื่อมโยงสู่งาน Business Analyst / PM" },
        prompt: {
          en: "Highlight how building software informs requirement feasibility, sprint sizing, and dev handoff.",
          th: "อธิบายว่าประสบการณ์เขียนโค้ดช่วยให้เข้าใจความเป็นไปได้ของ Requirement และทำงานร่วมกับทีม Dev ดีขึ้นอย่างไร",
        },
      },
    ],
  },
];

/** Visible case studies shown in listings. */
export const baPmShowcaseItems = baPmAllItems.filter((i) => !i.hidden);

const skillReferenceItems = [...uxuiAllItems, ...devAllItems].filter((i) => !i.hidden);
export const uxuiShowcaseItems = skillReferenceItems.filter((i) => i.track === "uxui");
export const devShowcaseItems = skillReferenceItems.filter((i) => i.track === "dev");

/**
 * ─────────────────────────────────────────────────────────────────────
 * 4. SKILL REFERENCE ARCHIVE (PAST WEB, UX/UI & LIVE PLATFORMS)
 * ─────────────────────────────────────────────────────────────────────
 */
const allWorkItemsRaw: ArchiveWorkItem[] = [
  {
    title: "Dual Degree Chula & Liverpool University",
    type: "Education Platform",
    discipline: "Web & Dev",
    url: "https://studenttracker.sc.chula.ac.th/dualdegree",
    year: "2025",
  },
  {
    title: "Chula Student Wellness",
    caseStudyId: "cusw-taskworkspace",
    type: "Internal Workspace",
    discipline: "Web & Dev",
    url: "https://cusw-workspace.sa.chula.ac.th/login",
    year: "2025",
  },
  {
    hidden: true,
    title: "PIITWEB",
    caseStudyId: "piitweb",
    type: "Web Studio & Design System",
    discipline: "UX/UI",
    url: "https://piitweb.com",
    year: "2025",
  },
  {
    title: "Thai Elite Estate",
    type: "Real Estate",
    discipline: "UX/UI",
    url: "https://thaieliteestate.com/en/",
    year: "2025",
  },
  {
    title: "From Thai Export",
    type: "Logistics",
    discipline: "UX/UI",
    url: "https://fromthaiexport.com/",
    year: "2025",
  },
  {
    title: "Wangchan Hospital",
    type: "Healthcare / Government",
    discipline: "UX/UI",
    url: "https://wangchanhospital.moph.go.th/",
    year: "2025",
  },
  {
    title: "Sam Hub Services",
    type: "Service & Commerce",
    discipline: "UX/UI",
    url: "https://samhubservice.com/",
    year: "2025",
  },
  {
    title: "Jaima-D Studio",
    type: "Organization",
    discipline: "UX/UI",
    url: "https://jaima-d.com/",
    year: "2025",
  },
  {
    title: "CTRL A All Design",
    type: "Organization",
    discipline: "UX/UI",
    url: "https://controla-alldesign.com/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Glisten Gangster",
    type: "Health & Beauty",
    discipline: "UX/UI",
    url: "https://glistengangster.com/",
    year: "2025",
  },
  {
    hidden: true,
    title: "The Silpin",
    type: "Thai Flavors",
    discipline: "UX/UI",
    url: "https://thesilpin.com/",
    year: "2025",
  },
  {
    title: "Plearn Dhamma",
    type: "Religion & Culture",
    discipline: "UX/UI",
    url: "https://plearndhamma.com/",
    year: "2025",
  },
  {
    hidden: true,
    title: "R&R Waste Management",
    type: "Environmental Prototype",
    discipline: "UX/UI",
    url: "https://www.figma.com/proto/g31jToaN5iHVjLYMhDpMOS/MWH?node-id=41-632&p=f&viewport=429%2C311%2C0.02&t=ukhozDLTyLzkppEX-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=41%3A632&show-proto-sidebar=1&page-id=0%3A1",
    year: "2025",
  },
  {
    hidden: true,
    title: "Balavi Academy",
    type: "Alternative Medicine Learning",
    discipline: "UX/UI",
    url: "https://www.figma.com/design/g31jToaN5iHVjLYMhDpMOS/MWH?node-id=2001-1921&t=hju0M0XTNBcFCvsX-1",
    year: "2025",
  },
  {
    hidden: true,
    title: "SCICU Openhouse 2025",
    type: "Event Information",
    discipline: "UX/UI",
    url: "https://www.figma.com/design/767fdMBnaiBw6ZERCDLRjg/SCI-OPH2025--Copy-?node-id=2003-9&t=43XmaV3QX8j3ESvR-1",
    year: "2025",
  },
  {
    hidden: true,
    title: "VidLoveVidYou 2025",
    type: "Web Application UI",
    discipline: "UX/UI",
    url: "https://www.figma.com/design/wk3NdxERvsW6h3EM0sHo5B/VLVU-Website--Copy-?node-id=4002-887&t=JUPn0j4eYGAvnaam-1",
    year: "2025",
  },
  {
    hidden: true,
    title: "Influencer Web Design",
    type: "Portfolio Template",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/influencer/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Skincare Web Design (Single)",
    type: "Beauty & Health",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/skincare-single/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Trading Web Design",
    type: "FinTech",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/trading/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Photographer Web Design",
    type: "Portfolio Template",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/photographer/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Manufacturing Company Web Design",
    type: "Manufacturing",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/manufacturing/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Skincare Web Design (Business)",
    type: "Beauty & Health",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/skincare-business/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Production House",
    type: "Entertainment",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/production-house/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Y&N IP Characters",
    type: "Entertainment",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/yohakuninto/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Clothes Shop",
    type: "E-Commerce",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/clothes/",
    year: "2025",
  },
  {
    hidden: true,
    title: "Pet Shop",
    type: "E-Commerce",
    discipline: "UX/UI",
    url: "https://preview.piitweb.com/pet-shop/",
    year: "2025",
  },
  {
    title: "Smovidya Election",
    caseStudyId: "smovidya-election",
    type: "Digital Voting Platform",
    discipline: "Web & Dev",
    url: "https://a9b11a35.smovidyaelection.pages.dev/",
    year: "2024",
  },
  {
    hidden: true,
    title: "CV Learning",
    type: "Education Prototype",
    discipline: "UX/UI",
    url: "https://www.figma.com/proto/b73QOC1zzWCSRN9ZTRNUGY/CV-Learn?node-id=156-272&t=0uKcmbcOQ3ZPAo5V-0&scaling=contain&content-scaling=fixed&starting-point-node-id=156%3A272&page-id=0%3A1",
    year: "2024",
  },
  {
    hidden: true,
    title: "SciAstral Openhouse 2024",
    type: "Interactive Information",
    discipline: "UX/UI",
    url: "https://www.figma.com/design/rNHWVaKP8kaKCQGvegPCxy/Openhouse-game--Copy-?node-id=511-1242&t=HCPjmr4OcsvChncn-1",
    year: "2024",
  },
];


const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Archive entries shown on the home page, each linking to its detail page. */
export const allWorkItems: ArchiveListItem[] = allWorkItemsRaw
  .filter((i) => !i.hidden)
  .map((i) => ({ ...i, id: i.caseStudyId ?? slugify(i.title) }));

/** Detail page for an archive entry that has no hand-written case study yet. */
function archiveCaseStudy(item: ArchiveWorkItem): ShowcaseCaseStudy {
  const t = (en: string): LocalizedText => ({ en, th: en });
  const isFigma = item.url.includes("figma.com");
  return {
    id: slugify(item.title),
    track: item.discipline === "Web & Dev" ? "dev" : "uxui",
    fromArchive: true,
    title: t(item.title),
    category: t(`${item.type} · ${item.discipline}`),
    description: {
      en: "Project overview coming soon.",
      th: "รายละเอียดโปรเจกต์เร็วๆ นี้",
    },
    role: t(""),
    duration: t(""),
    year: item.year,
    tools: [],
    ...(isFigma ? { figmaUrl: item.url } : { websiteUrl: item.url }),
    templateSections: [
      {
        number: "02",
        label: { en: "Challenges", th: "ความท้าทาย" },
        prompt: { en: "Describe the problem or constraints.", th: "อธิบายปัญหาหรือข้อจำกัดของโปรเจกต์" },
      },
      {
        number: "03",
        label: { en: "What I did", th: "สิ่งที่ทำ" },
        prompt: { en: "Describe your process and contribution.", th: "อธิบายกระบวนการและสิ่งที่ทำ" },
      },
      {
        number: "04",
        label: { en: "Outcome", th: "ผลลัพธ์" },
        prompt: { en: "Describe the result.", th: "อธิบายผลลัพธ์" },
      },
    ],
  };
}

/** Lookup list for `/showcase/[id]`: hand-written case studies plus generated archive pages. */
export const showcaseItems: ShowcaseCaseStudy[] = [
  ...baPmAllItems,
  ...uxuiAllItems,
  ...devAllItems,
  ...allWorkItemsRaw
    .filter((i) => !i.caseStudyId)
    .map(archiveCaseStudy),
];
