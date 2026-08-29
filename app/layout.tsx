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
// Ia cari elemen sendiri, jadi halaman lain tak perlu diubah.
// ============================================================

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import Background from "./components/Background";
import Motion from "./components/Motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { site } from "./site";

export const metadata: Metadata = {
  // Alamat asas untuk gambar perkongsian. Kekalkan localhost buat
  // masa ini; tukar kepada alamat sebenar bila laman ini disiarkan.
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: `${site.name} — ${site.owner}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Portfolio of Afif Ikram, a computer engineering student building towards cloud and DevOps engineering through hands-on projects.",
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