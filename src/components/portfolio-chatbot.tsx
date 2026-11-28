"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Code2,
  Compass,
  FileText,
  FolderGit2,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@/lib/lenis";
import { config } from "@/data/config";
import { BLOG_POSTS, CERTIFICATIONS, EXPERIENCE, SKILLS, TESTIMONIALS } from "@/data/constants";
import projects from "@/data/projects";
import { cn } from "@/lib/utils";

type NavAction = {
  label: string;
  href: string;
  external?: boolean;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: NavAction[];
};

const NAV_SHORTCUTS: { label: string; href: string; icon: React.ReactNode; external?: boolean }[] = [
  { label: "About", href: "/about", icon: <User className="w-3 h-3" /> },
  { label: "Tech Stack", href: "/#skills", icon: <Code2 className="w-3 h-3" /> },
  { label: "Experience", href: "/#experience", icon: <Briefcase className="w-3 h-3" /> },
  { label: "Projects", href: "/#projects", icon: <FolderGit2 className="w-3 h-3" /> },
  { label: "Contact", href: "/#contact", icon: <Mail className="w-3 h-3" /> },
  { label: "Resume", href: "/assets/Aadarsh Resume.pdf", icon: <FileText className="w-3 h-3" />, external: true },
];

const QUICK_PROMPTS = [
  "Who is Aadarsh?",
  "Experience & Ash-Tech",
  "Projects & Live Links",
  "Patents & IIT Patna",
  "Tech Stack",
  "Resume & Contact",
];

function buildReply(query: string): { text: string; actions?: NavAction[] } {
  const q = query.toLowerCase().trim();

  if (q.includes("resume") || q.includes("cv") || q.includes("pdf") || q.includes("download")) {
    return {
      text: `Aadarsh Thakur's verified Resume covers his 1+ year Full-Stack experience at Ash-Tech Solutions, M.Tech in AI & Data Science at IIT Patna, 2 Published Patents, and 7 production SaaS systems.`,
      actions: [
        { label: "Open Resume (PDF)", href: "/assets/Aadarsh Resume.pdf", external: true },
        { label: "View Experience", href: "/#experience" },
        { label: "Contact Aadarsh", href: "/#contact" },
      ],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("hire") ||
    q.includes("call") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("reach")
  ) {
    return {
      text: `Reach Aadarsh directly:\n• Email: ${config.email}\n• Phone: ${config.phone}\n• Location: ${config.location}`,
      actions: [
        { label: "Contact Form", href: "/#contact" },
        { label: "LinkedIn", href: config.social.linkedin, external: true },
        { label: "GitHub", href: config.social.github, external: true },
      ],
    };
  }

  if (
    q.includes("patent") ||
    q.includes("ip") ||
    q.includes("certif") ||
    q.includes("award") ||
    q.includes("codeathon") ||
    q.includes("honor")
  ) {
    const patents = CERTIFICATIONS.filter((c) => c.isPatent)
      .map((p) => `• ${p.title} (${p.issuer})`)
      .join("\n");
    const others = CERTIFICATIONS.filter((c) => !c.isPatent)
      .map((c) => `• ${c.title} — ${c.issuer}`)
      .join("\n");
    return {
      text: `Aadarsh holds 2 Published Patents & 4 Technical Honors:\n\nPublished Patents:\n${patents}\n\nCertifications:\n${others}`,
      actions: [
        { label: "View Patents Section", href: "/#experience" },
        { label: "Open Resume PDF", href: "/assets/Aadarsh Resume.pdf", external: true },
      ],
    };
  }

  if (
    q.includes("iit") ||
    q.includes("patna") ||
    q.includes("m.tech") ||
    q.includes("mtech") ||
    q.includes("b.tech") ||
    q.includes("btech") ||
    q.includes("bajaj") ||
    q.includes("educat") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("study")
  ) {
    return {
      text: `Academic Background:\n• M.Tech in AI & Data Science — IIT Patna (Jun 2026 – Jun 2028)\n• B.Tech in Computer Science Engineering — G.L. Bajaj Group of Institutions (2021 – 2025)`,
      actions: [
        { label: "Academic Timeline", href: "/#experience" },
        { label: "About Aadarsh", href: "/about" },
      ],
    };
  }

  if (
    q.includes("ash-tech") ||
    q.includes("ashtech") ||
    q.includes("ash tech") ||
    q.includes("exp") ||
    q.includes("work") ||
    q.includes("job") ||
    q.includes("intern") ||
    q.includes("company") ||
    q.includes("kaam")
  ) {
    const work = EXPERIENCE.slice(0, 2)
      .map((e) => `• ${e.title} @ ${e.company} (${e.startDate} – ${e.endDate})`)
      .join("\n");
    return {
      text: `Professional Experience:\n${work}\n\nKey Impact:\n• RESTful APIs with JWT, Firebase Auth & RBAC\n• 20–30% PostgreSQL & Supabase query speedup\n• Multi-tenant SaaS ERPs & serverless Cloud Functions`,
      actions: [
        { label: "View Experience", href: "/#experience" },
        { label: "Explore Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("bms")) {
    return {
      text: `Escrow BMS is an all-in-one Enterprise SaaS ERP unifying 6 modules: Rule 46 GST e-invoicing, attendance-driven payroll, double-entry Khaata ledger, inventory monitoring, sales CRM, and daily Hisab reconciliation.`,
      actions: [
        { label: "Open Escrow BMS", href: "https://escrow-bms-6fdeb.web.app", external: true },
        { label: "All Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("bill")) {
    return {
      text: `Escrow Bill is a Rule 46 compliant GST billing & invoicing engine with 10+ invoice templates, automobile showroom VIN/Chassis booking advances, automated HSN lookup, and UPI QR checkout.`,
      actions: [
        { label: "Open Escrow Bill", href: "https://www.bill.escrowbms.in/", external: true },
        { label: "All Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("ledger") || q.includes("khaata")) {
    return {
      text: `Escrow Account Ledger is a keyboard-first double-entry accounting suite with automated Monday Final settlement triggers, multi-party balance sheets, and immutable audit locking.`,
      actions: [
        { label: "Open Escrow Ledger", href: "https://www.ledger.escrowbms.in/", external: true },
        { label: "All Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("payroll") || q.includes("hrms")) {
    return {
      text: `Escrow Payroll is an automated HRMS & payroll platform featuring one-click monthly salary disbursements, tax computation, attendance check-ins, and printable PDF payslips.`,
      actions: [
        { label: "Open Escrow Payroll", href: "https://escrow-payroll.web.app", external: true },
        { label: "All Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("taliwo")) {
    return {
      text: `Taliwo.com is an AI-powered career platform for automated resume analysis, LinkedIn optimization, and career recommendations using LLM inference pipelines.`,
      actions: [
        { label: "Open Taliwo.com", href: "https://taliwo.com", external: true },
        { label: "All Projects", href: "/#projects" },
      ],
    };
  }

  if (
    q.includes("project") ||
    q.includes("saas") ||
    q.includes("built") ||
    q.includes("banaya") ||
    q.includes("clothez")
  ) {
    const list = projects.map((p) => `• ${p.title} (${p.category})`).join("\n");
    return {
      text: `Aadarsh has built ${projects.length} production systems:\n${list}`,
      actions: [
        { label: "View Projects", href: "/#projects" },
        { label: "Escrow BMS", href: "https://escrow-bms-6fdeb.web.app", external: true },
        { label: "Escrow Bill", href: "https://www.bill.escrowbms.in/", external: true },
        { label: "Escrow Ledger", href: "https://www.ledger.escrowbms.in/", external: true },
      ],
    };
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("language") ||
    q.includes("react") ||
    q.includes("postgres") ||
    q.includes("supabase") ||
    q.includes("python") ||
    q.includes("node")
  ) {
    const labels = Object.values(SKILLS)
      .map((s) => s.label)
      .join(", ");
    return {
      text: `Core Tech Stack:\n${labels}\n\nSpecialties: React 18/19, TypeScript, Node.js, Express.js, PostgreSQL (RLS), Supabase, Firebase, Python, AI/LLM APIs.`,
      actions: [
        { label: "Jump to 3D Keyboard", href: "/#skills" },
        { label: "View Projects", href: "/#projects" },
      ],
    };
  }

  if (q.includes("blog") || q.includes("article") || q.includes("medium") || q.includes("write")) {
    const posts = BLOG_POSTS.map((b) => `• ${b.title} (${b.date})`).join("\n");
    return {
      text: `Technical Writing on Medium:\n${posts}`,
      actions: [{ label: "Open Blogs Page", href: "/blogs" }],
    };
  }

  if (q.includes("review") || q.includes("endorse") || q.includes("testimonial") || q.includes("feedback")) {
    const quotes = TESTIMONIALS.map((t) => `• ${t.name} (${t.role}): "${t.content}"`).join("\n");
    return {
      text: `Endorsements:\n${quotes}`,
      actions: [{ label: "View Experience", href: "/#experience" }],
    };
  }

  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("aadarsh") ||
    q.includes("intro") ||
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("kaun") ||
    q.includes("baare")
  ) {
    return {
      text: `Aadarsh Thakur is a Full-Stack Developer & Cloud Systems Engineer (1+ yr experience at Ash-Tech Solutions) and an M.Tech candidate in AI & Data Science at IIT Patna.\n\nHighlights:\n• 6+ live production SaaS platforms\n• 2 Published Patents (IoT / Agri)\n• 20–30% PostgreSQL/Supabase speedup`,
      actions: [
        { label: "About Page", href: "/about" },
        { label: "Projects", href: "/#projects" },
        { label: "Resume PDF", href: "/assets/Aadarsh Resume.pdf", external: true },
      ],
    };
  }

  return {
    text: `Ask me anything about Aadarsh's Resume, Ash-Tech experience, IIT Patna M.Tech AI, 2 Published Patents, Tech Stack, or any of his projects — or use the navigation buttons above!`,
    actions: [
      { label: "Projects", href: "/#projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Resume PDF", href: "/assets/Aadarsh Resume.pdf", external: true },
    ],
  };
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm Buddy, Aadarsh's Portfolio Assistant. Ask anything about his Resume, IIT Patna M.Tech, Ash-Tech experience, Patents, or Projects — or jump straight to any section below!",
  actions: [
    { label: "Explore Projects", href: "/#projects" },
    { label: "Open Resume PDF", href: "/assets/Aadarsh Resume.pdf", external: true },
  ],
};

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  const handleNavigate = (href: string, external?: boolean) => {
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    if (href.startsWith("/#") && pathname === "/") {
      const targetId = href.slice(2);
      const el = document.getElementById(targetId);
      if (el) {
        setIsOpen(false);
        if (lenis) {
          lenis.scrollTo(el, {
            offset: -72,
            duration: 0.85,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: "smooth" });
        }
        if (lenis) {
          lenis.scrollTo(el, {
            offset: -72,
            duration: 0.85,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: "smooth" });
        }
        return;
      }
    }

    setIsOpen(false);
    router.push(href);
  };

  const sendMessage = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: query,
    };

    const reply = buildReply(query);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: reply.text,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-[1100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className={cn(
              "mb-3 w-[calc(100vw-2rem)] sm:w-[410px] rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[600px]",
              isDark
                ? "bg-zinc-950/95 border-zinc-800/90 text-zinc-100 shadow-black/75"
                : "bg-white/95 border-slate-200 text-slate-900 shadow-slate-300/70"
            )}
            style={{ backdropFilter: "blur(20px)" }}
          >
            {/* Gradient Header */}
            <div
              className={cn(
                "px-4 py-3.5 border-b flex items-center justify-between",
                isDark
                  ? "bg-gradient-to-r from-indigo-950/80 via-zinc-900 to-zinc-900 border-zinc-800"
                  : "bg-gradient-to-r from-blue-50 via-indigo-50/70 to-white border-slate-200"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-9 h-9 rounded-2xl flex items-center justify-center shadow-sm",
                    isDark
                      ? "bg-indigo-500/20 text-indigo-400 border border-indigo-400/30"
                      : "bg-blue-600 text-white"
                  )}
                >
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-tight leading-tight">
                    Buddy
                  </h4>
                  <p
                    className={cn(
                      "text-[11px] font-mono flex items-center gap-1.5 mt-0.5",
                      isDark ? "text-emerald-400" : "text-emerald-600"
                    )}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Resume &amp; Navigation Guide
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([INITIAL_MESSAGE])}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className={cn(
                    "p-1.5 rounded-xl transition-colors",
                    isDark
                      ? "hover:bg-zinc-800 text-zinc-400 hover:text-white"
                      : "hover:bg-slate-200/80 text-slate-500 hover:text-slate-900"
                  )}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className={cn(
                    "p-1.5 rounded-xl transition-colors",
                    isDark
                      ? "hover:bg-zinc-800 text-zinc-400 hover:text-white"
                      : "hover:bg-slate-200/80 text-slate-500 hover:text-slate-900"
                  )}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Navigation Bar */}
            <div
              className={cn(
                "px-3 py-2 border-b flex items-center gap-1.5 overflow-x-auto no-scrollbar",
                isDark
                  ? "bg-zinc-900/60 border-zinc-800/80"
                  : "bg-slate-50/90 border-slate-200/80"
              )}
            >
              <Compass
                className={cn(
                  "w-3.5 h-3.5 shrink-0 mr-0.5",
                  isDark ? "text-indigo-400" : "text-blue-600"
                )}
              />
              {NAV_SHORTCUTS.map((nav) => (
                <button
                  key={nav.label}
                  type="button"
                  onClick={() => handleNavigate(nav.href, nav.external)}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all",
                    isDark
                      ? "bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-indigo-600/20 hover:border-indigo-500/50 hover:text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 shadow-2xs"
                  )}
                >
                  {nav.icon}
                  <span>{nav.label}</span>
                </button>
              ))}
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-3.5 space-y-3.5 min-h-[240px] max-h-[330px]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "flex items-start gap-2.5",
                      isUser ? "justify-end" : "justify-start"
                    )}
                  >
                    {!isUser && (
                      <div
                        className={cn(
                          "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border",
                          isDark
                            ? "bg-zinc-900 border-zinc-800 text-indigo-400"
                            : "bg-blue-50 border-blue-200 text-blue-600"
                        )}
                      >
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[84%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line shadow-xs",
                        isUser
                          ? isDark
                            ? "bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-br-sm"
                            : "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-br-sm"
                          : isDark
                            ? "bg-zinc-900/95 border border-zinc-800 text-zinc-200 rounded-bl-sm"
                            : "bg-slate-100/90 border border-slate-200 text-slate-800 rounded-bl-sm"
                      )}
                    >
                      <p>{msg.text}</p>
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-current/10 flex flex-wrap gap-1.5">
                          {msg.actions.map((act) => (
                            <button
                              key={act.label}
                              type="button"
                              onClick={() => handleNavigate(act.href, act.external)}
                              className={cn(
                                "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all",
                                isDark
                                  ? "bg-indigo-500/15 border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/30 hover:text-white"
                                  : "bg-white border-blue-200 text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600"
                              )}
                            >
                              <span>{act.label}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {isUser && (
                      <div
                        className={cn(
                          "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                          isDark
                            ? "bg-indigo-600/25 text-indigo-300 border border-indigo-500/30"
                            : "bg-blue-100 text-blue-700 border border-blue-200"
                        )}
                      >
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Prompt Chips */}
            <div
              className={cn(
                "px-3 py-2 border-t flex gap-1.5 overflow-x-auto no-scrollbar",
                isDark
                  ? "border-zinc-800/80 bg-zinc-900/40"
                  : "border-slate-200 bg-slate-50/70"
              )}
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className={cn(
                    "shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors",
                    isDark
                      ? "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-indigo-500 hover:text-white"
                      : "bg-white border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600"
                  )}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className={cn(
                "p-2.5 border-t flex items-center gap-2",
                isDark ? "bg-zinc-950 border-zinc-800" : "bg-white border-slate-200"
              )}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about resume, IIT Patna, projects..."
                className={cn(
                  "flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm outline-none border transition-colors",
                  isDark
                    ? "bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-indigo-500"
                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500"
                )}
              />
              <button
                type="submit"
                aria-label="Send message"
                className={cn(
                  "p-2.5 rounded-xl text-white transition-all shrink-0 shadow-sm",
                  isDark
                    ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
                )}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle Ask Buddy"
        className={cn(
          "ml-auto group flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full shadow-2xl border transition-all duration-200 backdrop-blur-xl",
          isDark
            ? "bg-zinc-900/90 hover:bg-zinc-800/95 text-white border-indigo-500/40 shadow-[0_10px_30px_rgba(79,70,229,0.35)]"
            : "bg-white/95 hover:bg-slate-50 text-slate-900 border-slate-200 shadow-[0_10px_30px_rgba(37,99,235,0.18)]"
        )}
      >
        <span
          className={cn(
            "relative w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
            isDark
              ? "bg-gradient-to-br from-indigo-500 to-blue-600 text-white"
              : "bg-gradient-to-br from-blue-600 to-indigo-600 text-white"
          )}
        >
          {isOpen ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-900 animate-pulse" />
          )}
        </span>
        <span className="font-mono text-xs font-semibold tracking-tight">
          {isOpen ? "Close" : "Ask Buddy"}
        </span>
      </motion.button>
    </div>
  );
}
