// ============================================================
// MOTION — tiga animasi kandungan dalam satu komponen
// Fail: app/components/Motion.tsx
//
// 1. Kad naik dan jelas bila ia masuk skrin (scroll reveal)
// 2. Bar kemahiran mengisi dari sifar bila kadnya masuk skrin
// 3. Kandungan pudar masuk setiap kali tukar halaman
//
// Komponen ini dipasang SEKALI dalam app/layout.tsx. Ia cari
// elemen sendiri melalui senarai REVEAL di bawah, jadi fail-fail
// halaman TIDAK perlu diubah langsung. Nak satu blok baharu
// ikut animasi? Tambah nama kelasnya dalam senarai REVEAL.
//
// Kalau JavaScript gagal atas apa-apa sebab, kesan paling teruk
// ialah animasi tak jalan — kandungan tetap kelihatan penuh.
// ============================================================

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Blok yang akan naik bila di-scroll. Susunan tak penting.
const REVEAL = [
  ".page-head",
  ".section-head",
  ".detail-head",
  ".rail",
  ".mini-card",
  ".win",
  ".proj-card",
  ".cert-card",
  ".skill-card",
  ".legend",
  ".home-contact",
  ".detail-nav",
  ".rm-step",
  ".rm-update",
  ".sup-card",
  ".id-badge",
].join(", ");

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- 3. PUDAR MASUK SETIAP TUKAR HALAMAN ----------
    // Buang kelas, paksa browser kira semula, kemudian pasang
    // semula — itu yang mula semula animasi CSS.
    main.classList.remove("is-fresh");
    void main.offsetWidth;
    if (!reduce) {
      main.classList.add("is-fresh");
    }

    // ---------- 2. SIMPAN LEBAR SEBENAR SETIAP BAR ----------
    // Lebar asal ditulis sebagai inline style oleh skills/page.tsx.
    // Kita simpan nilai itu dahulu, kemudian kosongkan barnya.
    const bars = Array.from(main.querySelectorAll<HTMLElement>(".bar-fill"));
    for (const bar of bars) {
      const target = bar.dataset["w"] ?? bar.style.width;
      bar.dataset["w"] = target;
      if (!reduce) {
        bar.style.width = "0%";
      }
    }

    // Kalau pengguna minta kurangkan gerakan, berhenti di sini.
    // Semua kandungan kekal kelihatan seperti biasa.
    if (reduce) {
      return;
    }

    // ---------- 1. KAD NAIK BILA MASUK SKRIN ----------
    const nodes = Array.from(main.querySelectorAll<HTMLElement>(REVEAL));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const el = entry.target;
          if (!(el instanceof HTMLElement)) {
            continue;
          }

          el.classList.add("is-in");

          // Isi mana-mana bar yang berada dalam blok ini.
          const inner = Array.from(
            el.querySelectorAll<HTMLElement>(".bar-fill")
          );
          for (const bar of inner) {
            const w = bar.dataset["w"];
            if (w) {
              bar.style.width = w;
            }
          }

          // Sekali muncul, tak perlu perhati lagi.
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    for (const node of nodes) {
      node.classList.add("reveal");

      // Kad bersebelahan muncul berturut-turut, bukan serentak.
      const parent = node.parentElement;
      const order = parent ? Array.from(parent.children).indexOf(node) : 0;
      node.style.transitionDelay = `${Math.min(order, 5) * 60}ms`;

      observer.observe(node);
    }

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  // Komponen ini tak melukis apa-apa. Kerjanya semua di atas.
  return null;
}