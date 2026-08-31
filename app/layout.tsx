// ============================================================
// LAYOUT AKAR — rangka yang dikongsi semua halaman
// Fail: app/layout.tsx
//
// Navbar dan Footer diletak di sini sekali sahaja, jadi setiap
// halaman baharu terus dapat kedua-duanya tanpa ulang kod.
//
// Background juga dipasang di sini. Ia pilih kesan sendiri ikut
// halaman semasa — lihat app/components/Background.tsx.
//
// Motion pula menghidupkan kandungan: kad naik bila di-scroll,
// bar kemahiran mengisi, dan pudar masuk bila tukar halaman.
//
// Blok metadata di bawah ialah apa yang Google dan WhatsApp baca.
// Alamat tapak TIDAK ditulis di sini — ia datang dari site.url
// dalam app/site.ts, supaya ia wujud di satu tempat sahaja.
// ============================================================

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import Background from "./components/Background";
import Motion from "./components/Motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { site } from "./site";

// Ayat ini dipakai tiga kali di bawah (Google, Facebook/WhatsApp,
// X) jadi ia ditulis sekali di sini. Kalau nak ubah ayat, ubah
// di sini — ketiga-tiganya ikut.
const description =
  "Computer engineering student working towards cloud and DevOps engineering. Building from the Linux terminal up to containers, CI/CD pipelines and AWS infrastructure — every project documented.";

const shortDescription =
  "Cloud and DevOps in training. Linux, Docker, CI/CD, AWS and Terraform — learned by building, documented as I go.";

export const metadata: Metadata = {
  // Alamat asas. Semua pautan relatif di bawah (contoh "/")
  // dikembangkan dari sini, dan gambar perkongsian juga.
  metadataBase: new URL(site.url),

  // Tajuk dalam tab browser dan hasil carian Google.
  // Halaman lain isi %s sendiri, contoh "Projects | AFIF LABS".
  title: {
    default: `${site.name} — ${site.owner}`,
    template: `%s | ${site.name}`,
  },

  description,

  // Kata kunci yang padan dengan kandungan sebenar tapak ini.
  // Tiada gunanya letak kata kunci untuk benda yang tak wujud
  // pada halaman — Google bandingkan kedua-duanya.
  keywords: [
    "Afif Labs",
    "Afif Ikram",
    "Cloud Engineer",
    "DevOps Engineer",
    "Cloud and DevOps",
    "Computer Engineering",
    "Linux",
    "Docker",
    "Containers",
    "CI/CD",
    "GitHub Actions",
    "AWS",
    "Terraform",
    "Infrastructure as Code",
    "Portfolio",
  ],

  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,

  // Pengesahan Google Search Console. Kod ini khusus untuk
  // tapak Afif — jangan kongsi dan jangan tukar.
  verification: {
    google: "n8u7ArM74SFfWqQ2_elVK8JtW4L7OGOEn_zLNxHjKcI",
  },

  // Beritahu Google alamat rasmi tapak ini, supaya alamat
  // .vercel.app lama tak bersaing dengan afiflabs.com.
  alternates: {
    canonical: "/",
  },

  // Yang keluar bila pautan dikongsi di WhatsApp, LinkedIn,
  // Facebook, Discord. Gambarnya datang dari opengraph-image.tsx.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description,
  },

  // Yang keluar di X (Twitter).
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: shortDescription,
  },

  // Benarkan enjin carian indeks tapak ini sepenuhnya.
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
};

export default function RootLayout({ children }: { children: ReactNode }) {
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