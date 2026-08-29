// ============================================================
// LAYOUT AKAR — rangka yang dikongsi semua halaman
// Fail: app/layout.tsx
// ============================================================

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import Background from "./components/Background";
import Motion from "./components/Motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  // Website sebenar
  metadataBase: new URL("https://afifikram.vercel.app"),

  // Google / Browser title
  title: {
    default: "Afif Ikram | Computer Engineer",
    template: "%s | Afif Ikram",
  },

  // Google search description
  description:
    "Afif Ikram is a Computer Engineering student specializing in AI, Cloud Computing, Data Engineering, Software Development, and Embedded Systems.",

  // Google Search Console verification
  verification: {
    google: "FLFKgnXX2joFLTu4z5lc51jCJWYJTqVz9j7uoppADWU",
  },

  // Keywords related to personal brand
  keywords: [
    "Afif Ikram",
    "Afifikram",
    "Afif Ikram Computer Engineer",
    "Computer Engineering",
    "Artificial Intelligence",
    "AI",
    "Cloud Computing",
    "Data Engineering",
    "Machine Learning",
    "Software Development",
    "Embedded Systems",
    "Portfolio",
  ],

  // Canonical URL
  alternates: {
    canonical: "https://afifikram.vercel.app",
  },

  // Social media preview
  openGraph: {
    title: "Afif Ikram | Computer Engineer",
    description:
      "Computer Engineering portfolio of Afif Ikram — AI, Cloud Computing, Data Engineering, Software Development, and Embedded Systems.",
    url: "https://afifikram.vercel.app",
    siteName: "Afif Ikram",
    locale: "en_US",
    type: "website",
  },

  // Twitter / X preview
  twitter: {
    card: "summary_large_image",
    title: "Afif Ikram | Computer Engineer",
    description:
      "Computer Engineering portfolio of Afif Ikram — AI, Cloud, Data, Software and Embedded Systems.",
  },

  // Allow search engines to index the website
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Author information
  authors: [
    {
      name: "Afif Ikram",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Background />
        <Motion />

        <div className="site" id="top">
          <Navbar />

          <main className="main" id="main">
            {children}
          </main>

          <Footer />

          <a className="to-top" href="#top" aria-label="Back to top">
            <span aria-hidden="true">▲</span>
          </a>
        </div>
      </body>
    </html>
  );
}