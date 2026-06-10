import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

// Load Open Sans via next/font (no CSS @import needed — avoids PostCSS ordering issues)
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bankole Richard — Product Designer",
  description:
    "Product Designer with 2+ years of experience creating intuitive, user-centered digital experiences across web and mobile platforms. Specialising in UX strategy, interface design, and rapid prototyping.",
  openGraph: {
    title: "Bankole Richard — Product Designer",
    description:
      "Product Designer specialising in UX strategy, interface design, and rapid prototyping across EdTech, AI, fintech, and social platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={openSans.variable}>
      <body>{children}</body>
    </html>
  );
}
