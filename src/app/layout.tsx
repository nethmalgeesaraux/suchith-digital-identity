
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DottedWaveBackground } from "@/components/site/dotted-wave-background";
import { CursorTrail } from "@/components/site/cursor-trail";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Suchith Gunarathna | Personal Portfolio",
    template: "%s | Suchith Gunarathna",
  },
  description:
    "Explore the personal portfolio, academic journey, professional experience, research, achievements, and life journey of Suchith Gunarathna.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DottedWaveBackground />
        <CursorTrail />
        <div className="site-content-layer">{children}</div>
      </body>
    </html>
  );
}
