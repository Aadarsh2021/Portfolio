import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const BASE_PATH = "/assets/projects";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel="noopener"
        target="_new"
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          Live Production System
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Source Code (GitHub)
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  react: {
    title: "React 19 / 18",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  supabase: {
    title: "Supabase (RLS)",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express.js",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "escrow-bms",
    category: "Enterprise SaaS ERP",
    title: "Escrow BMS",
    src: "/assets/projects/escrow_bms.webp",
    screenshots: ["escrow_bms.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "https://escrow-bms-6fdeb.web.app",
    github: "https://github.com/Helpawave/Escrow-BMS",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            All-in-One Enterprise SaaS ERP &amp; Business Management Suite
          </TypographyP>
          <TypographyP className="font-mono">
            Unifies 6 enterprise modules: Rule 46 GST e-invoicing, attendance-driven automated payroll, double-entry Khaata ledger, real-time stock shortage triggers, CRM lead pipelines, and daily cash counter reconciliation. Built with Supabase PostgreSQL Row-Level Security (RLS) data isolation and sub-15ms query speed.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Architecture &amp; Features</TypographyH3>
          <p className="font-mono mb-2">
            Automated tax calculation (CGST, SGST, IGST) with live HSN code mapping, multi-role RBAC access control, and 14-day automated onboarding triggers.
          </p>
          <SlideShow images={[`${BASE_PATH}/escrow_bms.webp`]} />
        </div>
      );
    },
  },
  {
    id: "escrow-bill",
    category: "GST Invoicing Engine",
    title: "Escrow Bill",
    src: "/assets/projects/escrowbill.webp",
    screenshots: ["escrowbill.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "https://www.bill.escrowbms.in/",
    github: "https://github.com/escrowbms/escrow-invoice",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Rule 46 Compliant Enterprise Billing &amp; Invoicing Platform
          </TypographyP>
          <TypographyP className="font-mono">
            10+ industry invoice templates (Classic, Modern, Export, Thermal POS), dedicated automobile showroom vehicle booking advances with VIN/Chassis tracking, automated HSN lookup, and UPI instant checkout QR codes.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Production Highlights</TypographyH3>
          <p className="font-mono mb-2">
            Integrated WhatsApp Cloud API billing distribution, sub-second HSN search, and dual-tenant role routing.
          </p>
          <SlideShow images={[`${BASE_PATH}/escrowbill.webp`]} />
        </div>
      );
    },
  },
  {
    id: "escrow-ledger",
    category: "Financial Systems",
    title: "Escrow Account Ledger",
    src: "/assets/projects/escrow_ledger.webp",
    screenshots: ["escrow_ledger.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "https://www.ledger.escrowbms.in/",
    github: "https://github.com/Aadarsh2021/Escrow-Account-Ledger",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Keyboard-First Double-Entry Accounting Suite
          </TypographyP>
          <TypographyP className="font-mono">
            Engineered to handle high-volume transactional ledgers, automate Monday Final settlements, and keep multi-party balance sheets synchronized with immutable read-only audit locking.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Database Triggers &amp; Settlements</TypographyH3>
          <p className="font-mono mb-2">
            Automated PostgreSQL database triggers that enforce weekly Monday Final transaction cutoffs, multi-party ledger synchronization, cascading account purges, and live Credit/Debit tracking.
          </p>
          <SlideShow images={[`${BASE_PATH}/escrow_ledger.webp`]} />
        </div>
      );
    },
  },
  {
    id: "taliwo",
    category: "AI Platform",
    title: "Taliwo.com",
    src: "/assets/projects/taliwo.webp",
    screenshots: ["taliwo.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
      ],
    },
    live: "https://taliwo.com",
    github: "https://github.com/Aadarsh2021",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            AI-Powered Career &amp; Profile Optimization Platform
          </TypographyP>
          <TypographyP className="font-mono">
            Automated resume analysis, LinkedIn profile optimization, and career trajectory recommendations by integrating third-party AI services and external LLM inference pipelines.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/taliwo.webp`]} />
        </div>
      );
    },
  },
  {
    id: "clothez",
    category: "E-Commerce",
    title: "Clothez",
    src: "/assets/projects/clothez.webp",
    screenshots: ["clothez.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
      ],
    },
    live: "https://clothez-4c565.web.app/",
    github: "https://github.com/Aadarsh2021",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Luxury E-Commerce &amp; Real-Time Inventory Storefront
          </TypographyP>
          <TypographyP className="font-mono">
            High-performance luxury apparel storefront with real-time stock availability subscriptions in Supabase PostgreSQL, cart persistence, and friction-free multi-step checkout.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/clothez.webp`]} />
        </div>
      );
    },
  },
  {
    id: "escrow-payroll",
    category: "Enterprise HRMS & Payroll",
    title: "Escrow Payroll",
    src: "/assets/projects/escrow_payroll.webp",
    screenshots: ["escrow_payroll.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "https://escrow-payroll.web.app",
    github: "https://github.com/escrowbms/Escrow-Payroll",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Automated Enterprise Payroll Processing &amp; HRMS
          </TypographyP>
          <TypographyP className="font-mono">
            Enterprise payroll processing and HRMS platform featuring one-click monthly salary disbursements, tax deduction computation, daily attendance check-ins, leave approvals, and dynamic PDF payslip generation.
          </TypographyP>
          <ul className="list-disc ml-6 font-mono space-y-1 my-4 text-sm">
            <li>Automated monthly payroll cycles with wage, allowance, and tax computation</li>
            <li>One-click printable payslip generation with automated employee deduction breakdown</li>
            <li>Integrated employee directory, leave management workflows, and attendance analytics</li>
          </ul>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/escrow_payroll.webp`]} />
        </div>
      );
    },
  },
  {
    id: "portfolio-2",
    category: "Developer Showcase",
    title: "Portfolio",
    src: "/assets/projects/Portfolio.webp",
    screenshots: ["Portfolio.webp"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [
        PROJECT_SKILLS.firebase,
      ],
    },
    live: "https://aadarsh-portfolio-49ac6.web.app/",
    github: "https://github.com/Aadarsh2021/Portfolio",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Dual-Mode Developer Showcase (Netflix OTT + Bento UI)
          </TypographyP>
          <TypographyP className="font-mono">
            High-performance developer showcase featuring dual-mode Netflix OTT streaming view and interactive Bento Grid architecture with Lighthouse 95+ score and agentic discovery support (llms.txt &amp; ai-catalog.json).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={[`${BASE_PATH}/Portfolio.webp`]} />
        </div>
      );
    },
  },
];

export default projects;
