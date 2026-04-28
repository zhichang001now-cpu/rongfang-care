import type { Metadata } from "next";
import { Lora, DM_Sans, Noto_Serif_SC, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const heading = Lora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const zh = Noto_Serif_SC({
  variable: "--font-zh",
  weight: ["400", "500"],
  preload: false,
});

const ja = Noto_Serif_JP({
  variable: "--font-ja",
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  title: "RongFang Care — Your voice, when you can no longer speak",
  description:
    "A compassionate, AI-guided platform for Advance Care Planning. Document your wishes before you can't — for yourself, and for everyone who loves you.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${zh.variable} ${ja.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
