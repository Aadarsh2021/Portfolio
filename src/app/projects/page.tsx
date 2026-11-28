"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import projects from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

function Page() {
  return (
    <div className="container mx-auto md:px-16 xl:px-24 text-foreground min-h-screen py-28">
      <h1 className="text-4xl md:text-5xl font-bold mb-3">Production Projects</h1>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Enterprise SaaS ERPs, Rule 46 GST billing engines, double-entry accounting ledgers, AI platforms, and cloud systems engineered by Aadarsh Thakur.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden flex flex-col justify-between shadow-sm hover:border-primary/40 transition-colors"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
                <Image
                  src={project.src}
                  alt={project.title}
                  width={600}
                  height={400}
                  unoptimized
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                  {project.category}
                </span>
                <h2 className="text-xl font-bold mt-1">{project.title}</h2>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {[...project.skills.frontend, ...project.skills.backend].map((s) => (
                    <span
                      key={s.title}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-mono"
                    >
                      {s.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-5 pb-5 flex items-center gap-3">
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:underline"
              >
                <span>Live System</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page;
