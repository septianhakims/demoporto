import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { site } from "@/data/site";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${site.name} — Creative, Web & SEO Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.intro,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.intro,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: site.intro },
};

export const viewport: Viewport = {
  themeColor: "#141414",
};

// Structured data: tells Google this site is about a person and what they do
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Creative, Web Developer & SEO Specialist",
  description: site.intro,
  knowsAbout: site.services,
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  ...(site.email.includes("@") && !site.email.startsWith("your@") ? { email: `mailto:${site.email}` } : {}),
  sameAs: site.socials.map((s) => s.href).filter((h) => h.startsWith("http")),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
