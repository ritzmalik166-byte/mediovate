import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { SITE_METADATA } from "@/data/v2/homepage";
import "./v2.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../../fonts/inter-latin.woff2", weight: "100 900", style: "normal" },
    { path: "../../fonts/inter-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export default function V2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${inter.variable} mv-v2-root min-h-full bg-white text-[#0b1220]`}
    >
      {children}
    </div>
  );
}
