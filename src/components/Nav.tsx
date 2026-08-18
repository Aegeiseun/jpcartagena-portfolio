"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const LINKS = [
  { href: "#about", label: "ABOUT" },
  { href: "#skills", label: "SKILLS" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#contact", label: "CONTACT" },
];

export default function Nav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-end");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -16 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed inset-x-0 top-0 z-40 border-b border-phosphor-dark bg-crt-bg/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 font-mono text-xs sm:text-sm">
        <a
          href="#hero"
          className="text-glow tracking-wide text-phosphor whitespace-nowrap"
        >
          JP.OS{" "}
          <span className="hidden text-phosphor-dim sm:inline">
            {"// TERMINAL READY"}
          </span>
        </a>
        <nav className="flex items-center gap-4 sm:gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="tracking-wide text-phosphor-dim transition-colors hover:text-glow hover:text-phosphor"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
