"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { ArrowRight, Check, Copy, File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(config.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-screen z-[2]",
            "col-span-1",
            "flex flex-col justify-center items-start",
            "pt-24 pb-16 px-6 sm:px-12 md:pt-28 md:pb-16 md:px-16 lg:px-20 xl:px-24"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col w-full max-w-xl">
              {/* Status Badge */}
              <BlurIn delay={0.05}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium tracking-wide mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  OPEN FOR ENGINEERING &amp; AI ROLES &bull; IIT PATNA M.TECH
                </div>
              </BlurIn>

              {/* Name */}
              <BlurIn delay={0.1}>
                <h1
                  className={cn(
                    "leading-none font-bold text-slate-900 dark:text-slate-100 text-left",
                    "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
                    "cursor-default tracking-tight font-display"
                  )}
                >
                  Aadarsh{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                    Thakur
                  </span>
                </h1>
              </BlurIn>

              {/* Subtitle */}
              <BlurIn delay={0.15}>
                <p className="mt-2.5 text-xs sm:text-sm font-mono font-semibold tracking-wider text-muted-foreground uppercase">
                  Full-Stack Architect &amp; Cloud Systems Engineer
                </p>
              </BlurIn>

              {/* Bio Description */}
              <BlurIn delay={0.2}>
                <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  Architecting production SaaS platforms, sub-second PostgreSQL backends, and AI pipelines with React 19, TypeScript, Node.js, Supabase, and Firebase. Engineered multi-tenant SaaS ERPs, automated double-entry accounting engines, and sub-second database optimizations.
                </p>
              </BlurIn>

              {/* Action Buttons */}
              <BlurIn delay={0.25}>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link href="#projects">
                    <Button className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
                      <span>Explore Featured Systems</span>
                      <ArrowRight size={16} />
                    </Button>
                  </Link>

                  <Link
                    href="/assets/Aadarsh Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="flex items-center gap-2 font-medium">
                      <File size={16} />
                      <span>Verified CV (PDF)</span>
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 font-medium text-xs sm:text-sm"
                  >
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                    <span>{copied ? "Copied!" : "Copy Email"}</span>
                  </Button>

                  <div className="flex items-center gap-2">
                    <Link
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-can-hover"
                    >
                      <Button variant="outline" size="icon">
                        <SiGithub size={18} />
                      </Button>
                    </Link>
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-can-hover"
                    >
                      <Button variant="outline" size="icon">
                        <SiLinkedin size={18} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </BlurIn>

              {/* Metrics / Key Highlights */}
              <BlurIn delay={0.3}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 w-full">
                  <div className="p-3 rounded-xl border border-border/70 bg-card/70 backdrop-blur-md shadow-sm hover:border-primary/30 transition-all flex flex-col">
                    <span className="text-sm sm:text-base font-bold text-foreground font-mono">6+ Live</span>
                    <span className="text-[11px] text-muted-foreground mt-0.5">Production SaaS</span>
                  </div>
                  <div className="p-3 rounded-xl border border-border/70 bg-card/70 backdrop-blur-md shadow-sm hover:border-primary/30 transition-all flex flex-col">
                    <span className="text-sm sm:text-base font-bold text-foreground font-mono">IIT Patna</span>
                    <span className="text-[11px] text-muted-foreground mt-0.5">M.Tech AI &amp; DS</span>
                  </div>
                  <div className="p-3 rounded-xl border border-border/70 bg-card/70 backdrop-blur-md shadow-sm hover:border-primary/30 transition-all flex flex-col">
                    <span className="text-sm sm:text-base font-bold text-foreground font-mono">20-30%</span>
                    <span className="text-[11px] text-muted-foreground mt-0.5">DB Speedup</span>
                  </div>
                  <div className="p-3 rounded-xl border border-border/70 bg-card/70 backdrop-blur-md shadow-sm hover:border-primary/30 transition-all flex flex-col">
                    <span className="text-sm sm:text-base font-bold text-foreground font-mono">2 Patents</span>
                    <span className="text-[11px] text-muted-foreground mt-0.5">Published (IoT/Agri)</span>
                  </div>
                </div>
              </BlurIn>
            </div>
          )}
        </div>
        <div className="grid col-span-1 pointer-events-none"></div>
      </div>
      <div className="absolute bottom-6 left-[50%] -translate-x-1/2 z-10">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;