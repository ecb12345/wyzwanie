import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Fajniejszy związek przed świętami · Bezpłatne wyzwanie dla par (6–12 grudnia) | Ela Cwynar-Budzińska",
  description:
    "Fajniejszy związek przed świętami — tydzień dla związku (6–12 grudnia). Ćwiczenia dla par na maila: rozmowa albo wspólna aktywność, żeby przed świętami został czas na Was dwoje.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className={`${manrope.variable} ${newsreader.variable}`}>
        {children}
      </body>
    </html>
  );
}
