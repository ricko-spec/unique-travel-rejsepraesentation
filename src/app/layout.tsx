import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Skrifttyperne ligger i repoet (OFL, fra @fontsource). Tidligere hentede
// next/font/google dem fra Google under build; et fejlet hent plus genbrugt
// build-cache gav fra 2026-12-02 forskellige klassenavne i HTML og CSS, så hele
// siden faldt tilbage til Times. Lokale filer fjerner den afhængighed.
const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cormorant-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/cormorant-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fonts/cormorant-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/cormorant-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  display: "swap",
  variable: "--font-cormorant",
  fallback: ["Times New Roman", "serif"],
});

const openSans = localFont({
  src: [
    { path: "../fonts/open-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/open-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/open-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/open-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-open-sans",
  fallback: ["-apple-system", "BlinkMacSystemFont", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Unique Travel",
  description: "Skræddersyede rejser",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da" className={`${cormorant.variable} ${openSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
