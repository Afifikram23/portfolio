// ============================================================
// BACKGROUND BERGERAK — satu halaman satu kesan
// Fail: app/components/Background.tsx
//
// Komponen ini dipasang SEKALI dalam app/layout.tsx, jadi setiap
// halaman terus dapat background yang betul tanpa ulang kod.
//
// Padanan halaman:
//   /              -> hujan terminal (kanvas) + lantai perspektif di hero
//   /roadmap       -> rangkaian nod (kanvas)
//   /projects/*    -> rangkaian nod (kanvas)
//   /certificates  -> skrin CRT
//   /skills        -> aurora
//   /about         -> aurora
//   /contact       -> aurora
//
// Nak tukar padanan? Ubah fungsi fxForPath() sahaja.
// ============================================================

"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Tukar kepada false kalau lantai perspektif di hero rasa terlalu
// sibuk bersama hujan kod. Satu baris, tak perlu buang kod lain.
const SHOW_HERO_FLOOR = true;

type Fx = "aurora" | "nodes" | "matrix" | "crt";

function fxForPath(pathname: string): Fx {
  if (pathname === "/") {
    return "matrix";
  }
  // Roadmap dan projek berkongsi kesan yang sama — kedua-duanya
  // tentang benda yang saling bersambung.
  if (pathname.startsWith("/projects") || pathname.startsWith("/roadmap")) {
    return "nodes";
  }
  if (pathname.startsWith("/certificates")) {
    return "crt";
  }
  // /skills, /about, /contact dan apa-apa halaman baharu.
  return "aurora";
}

export default function Background() {
  const pathname = usePathname();
  const fx = fxForPath(pathname);
  const showFloor = SHOW_HERO_FLOOR && pathname === "/";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Dua kesan sahaja yang guna kanvas.
    if (fx !== "nodes" && fx !== "matrix") {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    // Hormat tetapan sistem "kurangkan gerakan".
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // ---------- HUJAN TERMINAL ----------
    if (fx === "matrix") {
      const cell = 14;
      const chars = "01ABCDEF#$%&*+-<>/|=";
      let drops: number[] = [];

      const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        const cols = Math.max(1, Math.floor(canvas.width / cell));
        drops = Array.from(
          { length: cols },
          () => Math.random() * (canvas.height / cell)
        );
      };

      resize();
      window.addEventListener("resize", resize);

      const timer = window.setInterval(() => {
        // Lunturkan bingkai lama tanpa menutup grid di belakang kanvas.
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.10)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";

        ctx.font = `${cell}px "Space Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const y = drops[i];
          if (y === undefined) {
            continue;
          }

          const glyph = chars[Math.floor(Math.random() * chars.length)] ?? "0";
          ctx.fillStyle =
            Math.random() > 0.976
              ? "rgba(110, 231, 135, 0.8)"
              : "rgba(53, 224, 200, 0.2)";
          ctx.fillText(glyph, i * cell, y * cell);

          const offScreen = y * cell > canvas.height;
          drops[i] = offScreen && Math.random() > 0.972 ? 0 : y + 1;
        }
      }, 80);

      return () => {
        window.clearInterval(timer);
        window.removeEventListener("resize", resize);
      };
    }

    // ---------- RANGKAIAN NOD ----------
    type Dot = { x: number; y: number; vx: number; vy: number };

    const reach = 140;
    let dots: Dot[] = [];
    let frame = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const area = canvas.width * canvas.height;
      const count = Math.min(70, Math.max(16, Math.round(area / 20000)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > canvas.width) {
          dot.vx *= -1;
        }
        if (dot.y < 0 || dot.y > canvas.height) {
          dot.vy *= -1;
        }
      }

      ctx.lineWidth = 1;

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (!a) {
          continue;
        }

        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          if (!b) {
            continue;
          }

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < reach) {
            const alpha = 0.22 * (1 - dist / reach);
            ctx.strokeStyle = `rgba(53, 224, 200, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(53, 224, 200, 0.55)";
      for (const dot of dots) {
        ctx.fillRect(dot.x - 1.5, dot.y - 1.5, 3, 3);
      }

      frame = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [fx]);

  return (
    <>
      <div className={`bgfx is-${fx}`} aria-hidden="true">
        {fx === "aurora" ? (
          <>
            <span className="bgfx-blob is-1" />
            <span className="bgfx-blob is-2" />
            <span className="bgfx-blob is-3" />
          </>
        ) : null}

        {fx === "crt" ? <span className="bgfx-sweep" /> : null}

        {fx === "nodes" || fx === "matrix" ? (
          <canvas className="bgfx-canvas" ref={canvasRef} />
        ) : null}
      </div>

      {showFloor ? (
        <div className="bgfx-hero" aria-hidden="true">
          <span className="bgfx-sun" />
          <span className="bgfx-floor" />
        </div>
      ) : null}
    </>
  );
}