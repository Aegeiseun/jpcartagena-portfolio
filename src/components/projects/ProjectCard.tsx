"use client";

import { motion } from "motion/react";
import LivePreviewFrame from "./LivePreviewFrame";

export type Project = {
  name: string;
  description: string;
  live: string;
  github: string;
};

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="terminal-panel overflow-hidden rounded-sm"
    >
      <LivePreviewFrame src={project.live} title={project.name} />
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <h3 className="font-mono text-sm tracking-widest text-phosphor sm:text-base">
          &gt; {project.name}
        </h3>
        <p className="font-mono text-xs leading-relaxed text-phosphor-soft sm:text-[13px]">
          {project.description}
        </p>
        <div className="mt-1 flex items-center gap-5 font-mono text-[11px] tracking-widest sm:text-xs">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-phosphor transition-colors hover:text-glow"
          >
            LIVE SITE ↗
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-phosphor-dim transition-colors hover:text-glow hover:text-phosphor"
          >
            GITHUB ↗
          </a>
        </div>
      </div>
    </motion.div>
  );
}
