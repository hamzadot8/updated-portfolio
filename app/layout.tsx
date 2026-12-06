import type { Metadata, Viewport } from "next";
import { Figtree, Shantell_Sans } from "next/font/google";

import { links, profile, siteUrl } from "@/lib/data";

import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const shantell = Shantell_Sans({
  subsets: ["latin"],
  axes: ["INFM"],
  variable: "--font-shantell",
});

const title = `${profile.name} — ${profile.headline}`;
const description =
  "Muhammad Hamza is a polyglot software engineer in Islamabad building AI agents, LLM document pipelines, full-stack web platforms and iOS SDKs.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["Muhammad Hamza", "Software Engineer", "Portfolio", "AI Agents", "LLM", "Python", "Next.js", "iOS", "NUST"],
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", url: "/", title, description, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: "National University of Sciences and Technology (NUST)",
  sameAs: [links.linkedin, links.github],
};

// Marks each .draw-on-view stroke with data-drawn the first time it is mostly visible.
const drawOnView = `if ("IntersectionObserver" in window) {
  document.documentElement.dataset.io = "";
  addEventListener("DOMContentLoaded", () => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-drawn", ""); io.unobserve(e.target); }
    }, { threshold: 0.6 });
    document.querySelectorAll(".draw-on-view").forEach((el) => io.observe(el));
  });
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${shantell.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Roughen any outline drawn through them so CSS lines read as pen strokes; three seeds let doodles "boil". */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          {[7, 19, 31].map((seed, i) => (
            <filter key={seed} id={i ? `rough-${i + 1}` : "rough"}>
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed} />
              <feDisplacementMap in="SourceGraphic" scale="3.5" />
            </filter>
          ))}
        </svg>
        <script dangerouslySetInnerHTML={{ __html: drawOnView }} />
        {children}
      </body>
    </html>
  );
}
