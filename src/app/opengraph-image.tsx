import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Jason Paul Cartagena — Vibe Coder / Creative Technologist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PHOSPHOR = "#39ff14";
const PHOSPHOR_DIM = "#1f8f11";
const PHOSPHOR_DARK = "#0c3d08";
const CRT_BG = "#050a05";

export default async function Image() {
  const [shareTechMono, vt323] = await Promise.all([
    readFile(
      join(process.cwd(), "src/assets/fonts/ShareTechMono-Regular.ttf")
    ),
    readFile(join(process.cwd(), "src/assets/fonts/VT323-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: CRT_BG,
          backgroundImage: `radial-gradient(ellipse at center, ${CRT_BG} 55%, #000000 100%)`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 1080,
            height: 510,
            border: `2px solid ${PHOSPHOR_DARK}`,
            padding: "48px 64px",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Share Tech Mono",
              fontSize: 24,
              letterSpacing: 4,
              color: PHOSPHOR_DIM,
            }}
          >
            JP.OS // TERMINAL READY
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "VT323",
                fontSize: 112,
                color: PHOSPHOR,
                textShadow: `0 0 24px rgba(57,255,20,0.85), 0 0 70px rgba(57,255,20,0.45)`,
                letterSpacing: 2,
              }}
            >
              JASON PAUL CARTAGENA
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Share Tech Mono",
                fontSize: 30,
                letterSpacing: 10,
                color: PHOSPHOR,
                textShadow: `0 0 12px rgba(57,255,20,0.6)`,
                marginTop: 4,
              }}
            >
              VIBE CODER · CREATIVE TECHNOLOGIST
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "Share Tech Mono",
              fontSize: 22,
              letterSpacing: 2,
              color: PHOSPHOR_DIM,
            }}
          >
            {"> SPEC-FIRST, AI-DIRECTED DEVELOPMENT"}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Share Tech Mono", data: shareTechMono, style: "normal" },
        { name: "VT323", data: vt323, style: "normal" },
      ],
    }
  );
}
