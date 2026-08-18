# Jason Paul Cartagena — Portfolio

A single-page portfolio built around a cinematic scroll-driven hero (a laptop the visitor scrolls "into," powering on into a green CRT terminal) that hands off into a Fallout/Pip-Boy-styled terminal UI for the rest of the page: About, Skills, Projects, and Contact.

Built with a spec-first, AI-directed workflow — the spec was written up front, then the build (scaffolding, implementation, testing, iteration) was directed end-to-end through [Claude Code](https://claude.com/claude-code).

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Motion:** GSAP + ScrollTrigger for the hero's pinned scroll sequence; [Motion](https://motion.dev) for section reveals and micro-interactions
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## Notable pieces

- **Hero:** a scroll-scrubbed GSAP timeline zooms a photo toward a fixed point on the pictured terminal's screen, crossfades to a pure-CSS glow partway through (so nothing raster ever gets stretched past the point of looking sharp), then hands off into a CRT power-on/boot-text sequence. Respects `prefers-reduced-motion`.
- **Projects:** each card embeds the actual live deployed site in a scaled-down, hover-to-interact iframe — not a screenshot.
- **OG image:** generated programmatically (`next/og`) in the same terminal-panel visual language as the site itself.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Links

- Live site: TBD
- Contact: [jpcartagena.business@gmail.com](mailto:jpcartagena.business@gmail.com) · [LinkedIn](https://www.linkedin.com/in/jpcartagena21/) · [GitHub](https://github.com/Aegeiseun)
