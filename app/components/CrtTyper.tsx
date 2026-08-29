// ============================================================
// CRT TYPER — teks terminal yang menaip sendiri
// Fail: app/components/CrtTyper.tsx
//
// Dipakai oleh skrin CRT di halaman utama. Ia taip aksara demi
// aksara, berhenti sebentar bila habis, kemudian ulang semula.
//
// Nak tukar teksnya? Ubah senarai LINES sahaja. Setiap baris
// ialah senarai bahagian, dan setiap bahagian boleh ada warna:
//   "dim"    = kelabu   (nama pengguna)
//   "yellow" = kuning   ([ok])
//   "pink"   = merah    ([..])
//   tiada    = hijau terminal biasa
// ============================================================

"use client";

import { useEffect, useState } from "react";

type Tone = "dim" | "yellow" | "pink";

type Part = { text: string; tone?: Tone };

const LINES: Part[][] = [
  [{ text: "afif@labs", tone: "dim" }, { text: ":~$ ./deploy.sh" }],
  [{ text: "[ok]", tone: "yellow" }, { text: " build image" }],
  [{ text: "[ok]", tone: "yellow" }, { text: " run tests" }],
  [{ text: "[ok]", tone: "yellow" }, { text: " scan for secrets" }],
  [{ text: "[..]", tone: "pink" }, { text: " push to cloud" }],
  [{ text: "afif@labs", tone: "dim" }, { text: ":~$ " }],
];

// Kelajuan menaip (milisaat setiap aksara) dan jeda sebelum ulang.
const SPEED = 34;
const HOLD = 5200;

// Ratakan semua baris menjadi satu senarai aksara. Dikira sekali
// sahaja bila fail dimuatkan, bukan setiap kali komponen dilukis.
type Cell = { ch: string; tone?: Tone };

const CELLS: Cell[] = [];

LINES.forEach((line, lineIndex) => {
  if (lineIndex > 0) {
    CELLS.push({ ch: "\n" });
  }
  for (const part of line) {
    for (const ch of part.text) {
      CELLS.push({ ch, tone: part.tone });
    }
  }
});

function toneClass(tone: Tone | undefined) {
  if (tone === "dim") {
    return "c-dim";
  }
  if (tone === "yellow") {
    return "c-yellow";
  }
  if (tone === "pink") {
    return "c-pink";
  }
  return undefined;
}

export default function CrtTyper() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Hormat tetapan "kurangkan gerakan": terus papar penuh.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(CELLS.length);
      return;
    }

    let typed = 0;
    let typer = 0;
    let hold = 0;

    const step = () => {
      typed = typed + 1;
      setCount(typed);

      if (typed >= CELLS.length) {
        window.clearInterval(typer);
        hold = window.setTimeout(() => {
          typed = 0;
          setCount(0);
          typer = window.setInterval(step, SPEED);
        }, HOLD);
      }
    };

    typer = window.setInterval(step, SPEED);

    return () => {
      window.clearInterval(typer);
      window.clearTimeout(hold);
    };
  }, []);

  // Cantumkan aksara bersebelahan yang sewarna menjadi satu span,
  // supaya kita tak hasilkan ratusan elemen kecil.
  const groups: { tone?: Tone; text: string }[] = [];

  for (const cell of CELLS.slice(0, count)) {
    const last = groups[groups.length - 1];
    if (last && last.tone === cell.tone) {
      last.text = last.text + cell.ch;
    } else {
      groups.push({ tone: cell.tone, text: cell.ch });
    }
  }

  return (
    <p className="crt-code">
      {groups.map((group, index) => (
        <span className={toneClass(group.tone)} key={index}>
          {group.text}
        </span>
      ))}
      <span className="crt-caret" />
    </p>
  );
}