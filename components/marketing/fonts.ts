import { Bricolage_Grotesque, Hanken_Grotesk, Kalam, Martian_Mono } from "next/font/google";

// Marketing pages only, except Bricolage: the root layout also loads it for the logo wordmark.

// Headlines. The width axis gives the condensed cut used for display sizes.
export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

export const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// Marks, scores and question numbers.
export const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// The examiner's red pen.
export const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

export const marketingFontVariables = [hanken, martian, kalam].map((font) => font.variable).join(" ");
