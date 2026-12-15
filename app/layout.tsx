import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SITE_URL } from "@/lib/site";
import { site } from "@/content/data";

const charter = localFont({
  src: [
    { path: "./fonts/charter_regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/charter_italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/charter_bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/charter_bold_italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-charter",
  display: "swap",
});
const archivo = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const iosevka = localFont({
  src: [
    { path: "./fonts/iosevka-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/iosevka-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-iosevka",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vrushabh Jain · AI/ML Engineer, Mumbai",
    template: "%s · Vrushabh Jain",
  },
  description: `${site.headline} ${site.subline}`,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  sameAs: site.links.map((l) => l.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${charter.variable} ${archivo.variable} ${iosevka.variable}`}>
      <body className="bg-ground text-ink font-serif antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:bg-ground focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
