import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import Script from "next/script";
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
    "Fajniejszy związek przed świętami · Bezpłatne wyzwanie dla par (30 listopada – 6 grudnia) | Ela Cwynar-Budzińska",
  description:
    "Fajniejszy związek przed świętami — tydzień dla związku (30 listopada – 6 grudnia). Ćwiczenia dla par na maila: rozmowa albo wspólna aktywność, żeby przed świętami został czas na Was dwoje.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className={`${manrope.variable} ${newsreader.variable}`}>
        {children}
        <Script id="mailerlite-universal" strategy="afterInteractive">
          {`(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
.push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
ml('account', '2343740');`}
        </Script>
      </body>
    </html>
  );
}
