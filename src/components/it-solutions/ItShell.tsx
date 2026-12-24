import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = localFont({
  variable: "--font-inter-face",
  src: [
    { path: "../../fonts/inter-latin.woff2", weight: "100 900", style: "normal" },
    { path: "../../fonts/inter-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export default function ItShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      data-its-page
      className={`${plusJakarta.variable} ${inter.variable} ${instrumentSerif.variable} font-inter`}
    >
      {children}
    </div>
  );
}
