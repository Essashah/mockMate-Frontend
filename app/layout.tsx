import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { bricolage } from "@/components/marketing/fonts";

import "./globals.css";

// Self-hosted at build time by next/font: no request to Google from the user's phone.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MockMate: O Level exam practice",
    template: "%s · MockMate",
  },
  description:
    "Practise O Level Maths (4024) and Physics (5054) with timed papers, instant marking and step-by-step worked answers.",
  applicationName: "MockMate",
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
