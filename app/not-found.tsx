// ============================================================
// HALAMAN 404 — dipapar bila alamat tak wujud
// Fail: app/not-found.tsx
//
// Next.js guna fail ini secara automatik untuk dua keadaan:
//   1. alamat yang tak sepadan dengan mana-mana halaman
//   2. bila kod kita panggil notFound(), contohnya di
//      app/projects/[slug]/page.tsx bila slug tak dikenali
//
// Navbar dan footer datang dari app/layout.tsx, jadi tak perlu
// ditulis semula di sini.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="section nf">
      <p className="nf-code" aria-hidden="true">
        404
      </p>

      <div className="win nf-win">
        <div className="win-bar">
          <span className="win-dots" aria-hidden="true">
            <span className="win-dot" />
            <span className="win-dot is-yellow" />
            <span className="win-dot is-turq" />
          </span>
          <span className="win-title">ERROR.LOG</span>
        </div>

        <div className="win-body">
          <p className="crt-code nf-log">
            <span className="c-dim">afif@labs</span>:~$ curl this-page
            {"\n"}
            <span className="c-pink">[404]</span> route not found
            {"\n"}
            <span className="c-yellow">[hint]</span> check the links below
          </p>

          <h1 className="section-title nf-title">THIS PAGE DOES NOT EXIST</h1>

          <p className="section-sub">
            The address you opened is not part of this site. It may have been a
            typo, or a page that was renamed while I was rebuilding things.
          </p>

          <div className="btn-row">
            <Link className="btn btn-primary" href="/">
              ◀ BACK HOME
            </Link>
            <Link className="btn btn-ghost" href="/projects">
              VIEW PROJECTS
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              CONTACT
            </Link>
          </div>

          <p className="note">
            If you got here from a link on this site, tell me and I will fix
            it — the contact page has my email.
          </p>
        </div>
      </div>
    </section>
  );
}