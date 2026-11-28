"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SKILLS, Skill } from "@/data/constants";
import { cn } from "@/lib/utils";

const ALL_SKILLS = Object.values(SKILLS);

const KEY_BINDINGS = [
  "1", "2", "3", "4", "5", "6",
  "Q", "W", "E", "R", "T", "Y",
  "A", "S", "D", "F", "G", "H",
  "Z", "X", "C", "V", "B", "N",
];

type CategoryId = "all" | "languages" | "frontend" | "backend" | "database" | "cloud-ai";

const CATEGORIES: { id: CategoryId; label: string; keys: string[] }[] = [
  { id: "all", label: "All (24)", keys: ALL_SKILLS.map((s) => s.name) },
  { id: "languages", label: "Languages", keys: ["ts", "js", "vue", "html", "css"] },
  { id: "frontend", label: "Frontend", keys: ["react", "nextjs", "tailwind", "prettier"] },
  { id: "backend", label: "Backend", keys: ["nodejs", "express", "npm", "nginx"] },
  { id: "database", label: "Databases", keys: ["postgres", "wordpress", "mongodb", "firebase"] },
  { id: "cloud-ai", label: "Cloud & AI", keys: ["aws", "vim", "vercel", "git", "github", "linux", "docker"] },
];

const DARK_INVERT_KEYS = new Set(["express", "github"]);

function playMechClick() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(320, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Ignore audio context restrictions
  }
}

export default function SkillsKeyboard3D() {
  const [activeSkill, setActiveSkill] = useState<Skill>(ALL_SKILLS[4]); // Default: React
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 16, rotateY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const highlightedSet = new Set(
    CATEGORIES.find((c) => c.id === activeCategory)?.keys ?? []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const idx = KEY_BINDINGS.indexOf(e.key.toUpperCase());
      if (idx !== -1 && ALL_SKILLS[idx]) {
        setActiveSkill(ALL_SKILLS[idx]);
        setPressedIndex(idx);
        playMechClick();
      }
    };

    const handleKeyUp = () => {
      setPressedIndex(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 16 - y * 12,
      rotateY: x * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 16, rotateY: 0 });
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 flex flex-col items-center gap-6 pointer-events-auto">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => {
          const selected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                const firstSkill = ALL_SKILLS.find((s) => cat.keys.includes(s.name));
                if (firstSkill) setActiveSkill(firstSkill);
              }}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 border",
                selected
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_rgba(99,102,241,0.45)]"
                  : "bg-card/70 text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Cyber-OLED HUD Display */}
      <motion.div
        key={activeSkill.name}
        initial={{ opacity: 0.7, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-2xl rounded-2xl border bg-zinc-950/90 dark:bg-zinc-950/95 text-white backdrop-blur-xl px-5 py-4 flex items-center gap-4 overflow-hidden"
        style={{
          borderColor: `${activeSkill.color}66`,
          boxShadow: `0 12px 40px -10px ${activeSkill.color}55, inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        {/* Subtle scanline glow */}
        <div
          className="absolute -left-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ backgroundColor: activeSkill.color }}
        />

        <div
          className="relative w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border border-white/15 bg-zinc-900/90 p-2.5"
          style={{
            boxShadow: `0 0 24px ${activeSkill.color}40, inset 0 0 12px ${activeSkill.color}25`,
          }}
        >
          <Image
            src={activeSkill.icon}
            alt={activeSkill.label}
            width={36}
            height={36}
            unoptimized
            className={cn(
              "w-9 h-9 object-contain",
              DARK_INVERT_KEYS.has(activeSkill.name) && "invert"
            )}
          />
        </div>

        <div className="relative flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {activeSkill.label}
            </h3>
            <span
              className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border font-semibold"
              style={{
                color: activeSkill.color === "#ffffff" || activeSkill.color === "#fff" ? "#e4e4e7" : activeSkill.color,
                borderColor: `${activeSkill.color}66`,
                backgroundColor: `${activeSkill.color}1F`,
              }}
            >
              KEY {KEY_BINDINGS[ALL_SKILLS.findIndex((s) => s.name === activeSkill.name)]}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-snug">
            {activeSkill.shortDescription}
          </p>
        </div>
      </motion.div>

      {/* 3D Isometric Mechanical Keyboard */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full flex justify-center py-2"
        style={{ perspective: "1300px" }}
      >
        <motion.div
          animate={{
            rotateX: tilt.rotateX,
            rotateY: tilt.rotateY,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className={cn(
            "relative w-full max-w-4xl rounded-[28px] p-4 sm:p-6 md:p-7",
            "bg-gradient-to-b from-zinc-900 via-zinc-900 to-black",
            "border border-zinc-700/80",
            "shadow-[0_32px_70px_rgba(0,0,0,0.6),0_12px_0_#18181b,inset_0_1px_1px_rgba(255,255,255,0.15)]"
          )}
        >
          {/* Ambient RGB Under-Chassis Glow */}
          <div
            className="absolute -inset-1 rounded-[30px] opacity-35 blur-xl -z-10 transition-colors duration-500"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${activeSkill.color}, transparent 70%)`,
            }}
          />

          {/* Top Aluminum Plate Header */}
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full animate-pulse"
                style={{
                  backgroundColor: activeSkill.color,
                  boxShadow: `0 0 10px ${activeSkill.color}`,
                }}
              />
              <span className="text-[11px] font-mono font-semibold tracking-widest text-zinc-400 uppercase">
                AADARSH // MECH-DECK 24
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 opacity-80" />
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
                HOVER &bull; CLICK &bull; TYPE
              </span>
            </div>
          </div>

          {/* 6x4 Sculpted Keycap Matrix */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-3.5 p-2 rounded-2xl bg-black/50 border border-white/5">
            {ALL_SKILLS.map((skill, idx) => {
              const isActive = activeSkill.name === skill.name;
              const isPressed = pressedIndex === idx;
              const isInCategory = highlightedSet.has(skill.name);
              const keyChar = KEY_BINDINGS[idx];
              const glowColor = skill.color === "#fff" || skill.color === "#ffffff" ? "#38bdf8" : skill.color;

              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  onMouseEnter={() => setActiveSkill(skill)}
                  onClick={() => {
                    setActiveSkill(skill);
                    playMechClick();
                  }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ y: 5, scale: 0.96 }}
                  animate={isPressed ? { y: 5, scale: 0.96 } : { y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 450, damping: 24 }}
                  className={cn(
                    "group relative flex flex-col items-center justify-center gap-1.5 rounded-xl p-2.5 sm:p-3 min-h-[82px] sm:min-h-[92px]",
                    "bg-gradient-to-b from-zinc-800 via-zinc-850 to-zinc-900",
                    "border transition-all duration-200 cursor-pointer select-none overflow-hidden",
                    isInCategory ? "opacity-100" : "opacity-30 grayscale",
                    isActive
                      ? "border-white/50"
                      : "border-zinc-700/80 hover:border-zinc-500"
                  )}
                  style={{
                    boxShadow: isActive
                      ? `0 6px 0 #09090b, 0 0 26px ${glowColor}66, inset 0 1px 1px rgba(255,255,255,0.22)`
                      : `0 6px 0 #09090b, 0 10px 18px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.12)`,
                  }}
                >
                  {/* Per-key RGB backlight pad */}
                  <div
                    className={cn(
                      "absolute inset-0 transition-opacity duration-300 pointer-events-none",
                      isActive ? "opacity-25" : "opacity-0 group-hover:opacity-15"
                    )}
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${glowColor}, transparent 72%)`,
                    }}
                  />

                  {/* Top-left shortcut & top-right active LED */}
                  <span className="absolute top-1.5 left-2 text-[9px] font-mono text-zinc-500 font-semibold">
                    {keyChar}
                  </span>
                  {isActive && (
                    <span
                      className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: glowColor,
                        boxShadow: `0 0 8px ${glowColor}`,
                      }}
                    />
                  )}

                  {/* Real Tech Logo */}
                  <Image
                    src={skill.icon}
                    alt={skill.label}
                    width={32}
                    height={32}
                    unoptimized
                    className={cn(
                      "relative w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-200 group-hover:scale-110 mt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]",
                      DARK_INVERT_KEYS.has(skill.name) && "invert"
                    )}
                  />

                  {/* Crisp Single-Line Tech Name */}
                  <span className="relative text-[11px] font-mono font-semibold text-zinc-200 tracking-tight truncate max-w-full">
                    {skill.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
