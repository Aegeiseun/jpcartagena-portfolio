import type { Metadata, Viewport } from "next";
import { Share_Tech_Mono, VT323 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
  weight: "400",
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
});

const TITLE = "Jason Paul Cartagena · Vibe Coder / Creative Technologist";
const DESCRIPTION =
  "Portfolio of Jason Paul Cartagena, a Vibe Coder and Creative Technologist who directs Claude Code through a spec-to-deploy workflow to ship production websites and Shopify stores.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aegeiseun.com"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#080f08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${shareTechMono.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-crt-bg text-phosphor">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
