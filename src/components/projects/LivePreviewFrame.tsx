"use client";

import { useEffect, useRef, useState } from "react";

const PREVIEW_W = 1440;
const PREVIEW_H = 900;

export default function LivePreviewFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / PREVIEW_W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="group relative aspect-[8/5] overflow-hidden border-b border-phosphor-dark bg-black"
    >
      {inView && scale > 0 ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="preview-frame absolute top-0 left-0 origin-top-left border-0"
          style={{
            width: PREVIEW_W,
            height: PREVIEW_H,
            transform: `scale(${scale})`,
          }}
        />
      ) : (
        <div className="flex h-full items-center justify-center font-mono text-xs text-phosphor-dim">
          &gt; LOADING PREVIEW...
        </div>
      )}
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-20" />
      <div className="preview-hover-veil pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[1px] transition-opacity duration-200">
        <span className="preview-hover-label text-glow-strong font-mono text-[10px] tracking-widest text-phosphor-bright sm:text-xs">
          [ HOVER TO INTERACT ]
        </span>
        <span className="preview-static-label text-glow-strong font-mono text-[10px] tracking-widest text-phosphor-bright sm:text-xs">
          [ LIVE PREVIEW ]
        </span>
      </div>
    </div>
  );
}
