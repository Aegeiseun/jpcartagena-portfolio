"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";

const EMAIL = "jpcartagena.business@gmail.com";

function ContactCard({
  index,
  label,
  value,
  href,
}: {
  index: number;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="terminal-panel group block rounded-sm px-5 py-6"
    >
      <p className="font-mono text-xs tracking-widest text-phosphor-dim">
        &gt; {label}
      </p>
      <p className="mt-2 font-mono text-sm text-phosphor transition-colors group-hover:text-glow sm:text-base">
        {value} ↗
      </p>
    </motion.a>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable; the mailto link above still works.
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-crt-bg px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" title="CONTACT" />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 font-mono text-sm leading-relaxed text-phosphor-soft sm:text-base"
        >
          &gt; Open to freelance builds, consulting, and full-time roles.
          Reach out through whichever channel is easiest.
        </motion.p>

        <div className="grid gap-6 sm:grid-cols-3">
          <ContactCard
            index={0}
            label="GITHUB"
            value="@Aegeiseun"
            href="https://github.com/Aegeiseun"
          />
          <ContactCard
            index={1}
            label="LINKEDIN"
            value="/in/jpcartagena21"
            href="https://www.linkedin.com/in/jpcartagena21/"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="terminal-panel group rounded-sm px-5 py-6"
          >
            <a href={`mailto:${EMAIL}`} className="block">
              <p className="font-mono text-xs tracking-widest text-phosphor-dim">
                &gt; EMAIL
              </p>
              <p className="mt-2 font-mono text-sm break-all text-phosphor transition-colors group-hover:text-glow sm:text-base">
                {EMAIL}
              </p>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 font-mono text-[11px] tracking-widest text-phosphor-dark transition-colors hover:text-phosphor"
            >
              {copied ? "[ COPIED TO CLIPBOARD ]" : "[ CLICK TO COPY ]"}
            </button>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center font-mono text-[11px] tracking-[0.3em] text-phosphor-dark"
        >
          &gt; END OF TRANSMISSION.
        </motion.p>
      </div>
    </section>
  );
}
