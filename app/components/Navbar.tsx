// ============================================================
// NAVBAR — dikongsi oleh semua halaman
// Fail: app/components/Navbar.tsx
//
// "use client" diperlukan sebab kita guna usePathname() untuk
// tahu halaman mana sedang dibuka (supaya link itu dihighlight),
// dan sebab kita dengar scroll untuk dua perkara:
//   - navbar jadi lebih pekat dan nipis selepas scroll turun
//   - garis kemajuan bacaan di bawah navbar
// ============================================================

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { navLinks, site } from "../site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;

      const bar = barRef.current;
      if (bar) {
        // scaleX lebih murah daripada tukar lebar — browser tak
        // perlu kira semula susun atur setiap kali kita scroll.
        bar.style.transform = `scaleX(${progress})`;
      }

      setScrolled(y > 12);
    };

    const onScroll = () => {
      // Jangan kira lebih daripada sekali setiap bingkai skrin.
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [pathname]);

  // Adakah link ini halaman yang sedang dibuka?
  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  }

  return (
    <header className={scrolled ? "nav is-scrolled" : "nav"}>
      <div className="nav-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-icon" aria-hidden="true">
            ▚
          </span>
          <span className="brand-text">{site.name}</span>
        </Link>

        {/* Butang hamburger — hanya nampak di telefon */}
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>

        <nav className={open ? "nav-links is-open" : "nav-links"}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "nav-link is-active" : "nav-link"}
              aria-current={isActive(link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Garis kemajuan bacaan. Hiasan sahaja, jadi disembunyikan
          daripada pembaca skrin. */}
      <span className="nav-progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}