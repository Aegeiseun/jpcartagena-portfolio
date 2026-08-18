"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

const BOOT_LINES = [
  "> INITIALIZING J.P.OS TERMINAL...",
  "> LOADING PROFILE: CARTAGENA, JASON PAUL",
  "> ROLE: VIBE CODER // CREATIVE TECHNOLOGIST",
  "> STACK: CLAUDE CODE + NEXT.JS + TAILWIND",
  "> ACCESS GRANTED",
];

// Intrinsic size of the hero photo, and the screen's region within it
// (as fractions of the image), measured from the source asset. This lets
// us compute the screen's exact on-screen position/size (under
// object-fit: cover) at any viewport size without waiting on an
// image-load/measurement round trip.
const IMG_W = 1672;
const IMG_H = 941;
const SCREEN = { xPct: 0.4265, yPct: 0.4006, wPct: 0.1196, hPct: 0.1445 };

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const bootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const els = {
      intro: introRef.current,
      hint: hintRef.current,
      scene: sceneRef.current,
      photo: photoRef.current,
      glow: glowRef.current,
      boot: bootRef.current,
      overlay: overlayRef.current,
      cursor: cursorRef.current,
    };
    if (Object.values(els).some((el) => !el)) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Where the screen lands on-screen given object-fit: cover sizing of
    // the (fixed, known-dimension) hero photo within the stage — the photo
    // is scaled up (not down) until it fills the stage completely, so it
    // always covers edge-to-edge with no letterboxing, at the cost of
    // cropping whichever axis overflows.
    const stageRect = stageRef.current!.getBoundingClientRect();
    const coverRatio = Math.max(
      stageRect.width / IMG_W,
      stageRect.height / IMG_H
    );
    const renderedW = IMG_W * coverRatio;
    const renderedH = IMG_H * coverRatio;
    const offsetX = (stageRect.width - renderedW) / 2;
    const offsetY = (stageRect.height - renderedH) / 2;
    const screenLeft = offsetX + SCREEN.xPct * renderedW;
    const screenTop = offsetY + SCREEN.yPct * renderedH;
    const screenW = SCREEN.wPct * renderedW;
    const screenH = SCREEN.hPct * renderedH;

    gsap.set(els.glow, {
      left: screenLeft,
      top: screenTop,
      width: screenW,
      height: screenH,
    });

    const ctx = gsap.context(() => {
      gsap.set(els.boot, { opacity: 0 });
      gsap.set(els.overlay, { opacity: 0 });
      gsap.set(els.glow, { opacity: 0 });
      lineRefs.current.forEach(
        (el) => el && gsap.set(el, { opacity: 0, y: 6 })
      );
      gsap.set(els.cursor!, { opacity: 0 });

      if (reduceMotion) {
        gsap.set(els.intro, { opacity: 0 });
        gsap.set(els.hint, { opacity: 0 });
        gsap.set(els.scene, { opacity: 0 });
        gsap.set(els.boot, { opacity: 1 });
        gsap.set(els.overlay, { opacity: 0.55 });
        gsap.set(els.cursor!, { opacity: 1 });
        lineRefs.current.forEach(
          (el) => el && gsap.set(el, { opacity: 1, y: 0 })
        );
        return;
      }

      // Zoom the whole photo toward the screen's own position, so it reads
      // as a camera push into the screen rather than the screen alone
      // scaling up in place.
      const originX = screenLeft + screenW / 2;
      const originY = screenTop + screenH / 2;
      gsap.set(els.scene, { transformOrigin: `${originX}px ${originY}px` });

      const targetScale =
        Math.max(window.innerWidth / screenW, window.innerHeight / screenH) *
        1.15;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: stageRef.current,
        },
      });

      tl.to(els.intro, { opacity: 0, y: -16, duration: 0.45 }, 0)
        .to(els.hint, { opacity: 0, duration: 0.3 }, 0)
        .to(els.scene, { scale: targetScale, duration: 3.4 }, 0)
        // Hand off from the photo to a plain CSS glow before the photo's
        // own resolution runs out, so nothing raster ever gets stretched
        // past the point of looking sharp. The glow is drawn flat/
        // straight-on, so this also resolves the photo's natural camera
        // angle rather than carrying that "lean" all the way in. Starts
        // right as the intro title finishes clearing, so the two beats
        // read as sequential rather than overlapping.
        .to(els.photo, { opacity: 0, duration: 0.4 }, 0.45)
        .to(els.glow, { opacity: 1, duration: 0.4 }, 0.45)
        .to(els.scene, { opacity: 0, duration: 0.3 }, 3.4)
        .set(els.boot, { opacity: 1 }, 3.25)
        // Power-on flicker, then the boot readout — kept tight (lines
        // packed close, short reveal each) so the stretch between "fully
        // zoomed in" and "info fully on screen" is quick, not a long
        // stare at a blank glow.
        .fromTo(
          els.overlay,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.08 },
          3.25
        )
        .to(els.overlay, { opacity: 0.15, duration: 0.08 }, 3.33)
        .to(els.overlay, { opacity: 0.7, duration: 0.08 }, 3.41)
        .to(els.overlay, { opacity: 0.25, duration: 0.08 }, 3.49)
        .to(els.overlay, { opacity: 0.55, duration: 0.3 }, 3.57);

      lineRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, { opacity: 1, y: 0, duration: 0.2 }, 3.9 + i * 0.25);
      });
      tl.to(els.cursor!, { opacity: 1, duration: 0.1 }, 3.9);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[300vh] md:h-[350vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-crt-bg"
      >
        {/* opening title */}
        <div
          ref={introRef}
          className="pointer-events-none absolute top-[10%] left-1/2 z-10 w-full -translate-x-1/2 px-6 text-center"
        >
          <h1 className="font-display text-glow-strong text-4xl tracking-wide text-phosphor sm:text-6xl md:text-7xl">
            JASON PAUL CARTAGENA
          </h1>
          <p className="text-glow mt-2 text-xs tracking-[0.3em] text-phosphor sm:text-sm md:text-base">
            VIBE CODER · CREATIVE TECHNOLOGIST
          </p>
        </div>

        {/* scroll hint */}
        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-[6%] left-1/2 z-10 -translate-x-1/2 text-center text-[10px] tracking-[0.3em] text-phosphor-dim sm:text-xs"
        >
          <p>▼ SCROLL TO POWER ON ▼</p>
        </div>

        {/* scene: the terminal photo, scaled around the screen's position
            by the scroll timeline */}
        <div ref={sceneRef} className="absolute inset-0">
          <div ref={photoRef} className="absolute inset-0">
            <Image
              src="/images/hero-terminal.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          {/* vector screen glow: takes over from the photo partway through
              the zoom, positioned/sized to land exactly where the photo's
              screen was, but stays perfectly crisp at any scale since
              it's plain CSS rather than a raster image */}
          <div
            ref={glowRef}
            className="absolute overflow-hidden rounded-[14%] opacity-0"
            style={{
              background:
                "radial-gradient(circle, var(--phosphor-bright) 0%, var(--phosphor) 45%, var(--phosphor-dim) 75%, var(--crt-bg-elevated) 100%)",
              boxShadow: "0 0 60px var(--phosphor-glow)",
            }}
          />
        </div>

        {/* boot content: a viewport-sized layer independent of the
            scene's scale, so text sizing never inherits the zoom */}
        <div
          ref={bootRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 opacity-0 motion-reduce:opacity-100"
        >
          <div className="flex w-full max-w-xl flex-col gap-3 font-mono text-glow text-sm text-phosphor sm:text-base md:gap-4 md:text-xl">
            {BOOT_LINES.map((line, i) => (
              <p
                key={line}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="translate-y-1.5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
              >
                {line}
              </p>
            ))}
            <span
              ref={cursorRef}
              className="animate-cursor-blink inline-block h-[1em] w-[0.6em] bg-phosphor align-middle opacity-0 motion-reduce:opacity-100"
            />
          </div>
        </div>

        {/* full-bleed CRT power-on overlay */}
        <div
          ref={overlayRef}
          className="crt-vignette crt-scanlines pointer-events-none absolute inset-0 z-30 opacity-0 motion-reduce:opacity-55"
        />
      </div>
    </section>
  );
}
