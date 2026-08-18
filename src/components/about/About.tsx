"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";

const LOG = [
  {
    role: "FREELANCE WEB & SHOPIFY DEV (VIBE CODING)",
    date: "DEC 2025 – PRESENT",
    detail:
      "Independent, Upwork clients. Building custom Next.js and Shopify sites through a spec-first, AI-directed workflow: I write the spec, then direct Claude Code through the build, and handle client communication end-to-end.",
  },
  {
    role: "NO-CODE / LOW-CODE DEVELOPER, ESTEL STUDIO",
    date: "AUG 2023 – NOV 2024",
    detail:
      "Remote, part-time. Built and deployed web and mobile apps on Bubble.io, Webflow, and Softr, automated workflows in Adalo, Glide, and FlutterFlow, and managed client databases in Xano and Airtable.",
  },
  {
    role: "COMMUNITY / SYSTEMS / VIDEO, CRYPTO PROJECTS",
    date: "2021 – EARLY 2025",
    detail:
      "All-in-one VA across several $50M–$500M+ crypto projects. Moderated Discord and Telegram communities of 10K to 50K+ members, managed bot configs and access permissions, and produced short-form video content.",
  },
  {
    role: "COMPLIANCE MONITORING ANALYST, CITIBANK",
    date: "MAR 2023 – MAY 2024",
    detail:
      "Hybrid, Taguig. Managed user identity records and access privileges across the organization, running regular audits and log reviews to catch discrepancies early.",
  },
];

export default function About() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-crt-bg px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="01" title="ABOUT" />

        <div className="grid gap-10 md:grid-cols-[260px_1fr] md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="terminal-panel mx-auto w-full max-w-[260px] overflow-hidden rounded-sm"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/jp-portrait.jpg"
                alt="Jason Paul Cartagena"
                fill
                sizes="260px"
                className="object-cover grayscale contrast-125 brightness-95"
              />
              <div className="pointer-events-none absolute inset-0 mix-blend-color bg-phosphor opacity-90" />
              <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-30" />
            </div>
            <p className="border-t border-phosphor-dark px-3 py-2 font-mono text-[10px] tracking-widest text-phosphor-dim">
              &gt; PERSONNEL_FILE.JPG
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-y-5 font-mono text-sm leading-relaxed text-phosphor-soft sm:text-base">
              <p>
                I didn&apos;t start in code. I started in spreadsheets,
                Discord servers, and no-code canvases, learning how software
                actually gets used by building it for real people, under
                real deadlines.
              </p>
              <p>
                In late 2025 I started directing Claude Code through a
                spec-first, AI-assisted workflow. I write the spec, then
                guide the build end to end: scaffolding, implementation,
                testing, and deployment, reviewing every line for
                correctness and design fidelity instead of typing each one
                myself. It&apos;s a faster way to build without giving up
                the judgment a human brings to the table.
              </p>
              <p>
                Four-plus years of remote-first operations work sits
                underneath all of it: community management, systems
                administration, compliance audits. It taught me to work
                asynchronously, document clearly, and ship without
                hand-holding. That&apos;s the throughline: understand what a
                system actually needs to do, then build it well and explain
                it clearly to the people who&apos;ll use it.
              </p>
            </div>

            <div className="terminal-panel mt-8 divide-y divide-phosphor-dark/60 rounded-sm">
              {LOG.map((entry, i) => {
                const open = openIndex === i;
                return (
                  <div key={entry.role}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full flex-col gap-1 px-4 py-3 text-left text-xs transition-colors hover:bg-phosphor-dark/10 sm:flex-row sm:items-center sm:justify-between sm:text-[13px]"
                    >
                      <span className="flex items-center gap-2 tracking-wide text-phosphor-dim">
                        <span
                          className={`inline-block transition-transform ${open ? "rotate-90" : ""}`}
                        >
                          &gt;
                        </span>
                        {entry.role}
                      </span>
                      <span className="pl-5 tracking-wide text-phosphor-dark sm:pl-0">
                        {entry.date}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-4 pl-9 font-mono text-xs leading-relaxed text-phosphor-dim/90 sm:text-[13px]">
                            {entry.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
