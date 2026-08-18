import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const vt323 = await readFile(
    join(process.cwd(), "src/assets/fonts/VT323-Regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080f08",
          border: "2px solid #39ff14",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "VT323",
            fontSize: 22,
            color: "#39ff14",
            lineHeight: 1,
          }}
        >
          &gt;_
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "VT323", data: vt323, style: "normal" }] }
  );
}
