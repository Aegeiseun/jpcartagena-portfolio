"use client";

import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";

const GROUPS = [
  {
    id: "vibe-coding",
    title: "VIBE CODING / AI-ASSISTED DEV",
    tools: [
      "Claude Code",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
      "Shopify (Liquid & Apps)",
    ],
  },
  {
    id: "no-code",
    title: "NO-CODE / LOW-CODE",
    tools: [
      "Bubble.io",
      "Webflow",
      "Softr",
      "Adalo",
      "Glide",
      "FlutterFlow",
      "Xano",
      "Airtable",
      "Zapier",
    ],
  },
  {
    id: "ai-tools",
    title: "AI TOOLS",
    tools: ["Claude", "ChatGPT", "Grok", "Gemini"],
  },
  {
    id: "ops-pm",
    title: "OPS / PM / ASYNC COLLABORATION",
    tools: [
      "Notion",
      "Asana",
      "ClickUp",
      "Monday.com",
      "Slack",
      "Loom",
      "Google Workspace",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-crt-bg px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="02" title="SKILLS" />

        <div className="grid gap-6 sm:grid-cols-2">
          {GROUPS.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="terminal-panel rounded-sm"
            >
              <div className="flex flex-col gap-1 border-b border-phosphor-dark px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <h3 className="font-mono text-xs tracking-widest text-phosphor sm:text-sm">
                  &gt; {group.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] tracking-widest text-phosphor-dark">
                  [{String(group.tools.length).padStart(2, "0")} LOADED]
                </span>
              </div>
              <ul className="divide-y divide-phosphor-dark/40 px-4">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="group flex items-center gap-3 py-2.5 font-mono text-xs text-phosphor-dim transition-colors hover:text-glow hover:text-phosphor sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-phosphor-dim shadow-[0_0_4px_var(--phosphor-glow)] transition-all group-hover:bg-phosphor group-hover:shadow-[0_0_8px_var(--phosphor-glow)]" />
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
