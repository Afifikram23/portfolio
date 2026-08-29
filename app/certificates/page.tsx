// ============================================================
// HALAMAN CERTIFICATES — "/certificates"
// Fail: app/certificates/page.tsx
//
// Selagi array `certificates` kosong, halaman ini papar kad
// "COMING SOON" sahaja. Tiada sijil palsu dipaparkan.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { certificates, targets } from "./certificates";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Certifications Afif Ikram is working towards on the path to cloud and DevOps engineering.",
};

export default function CertificatesPage() {
  const hasCertificates = certificates.length > 0;

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">CREDENTIALS</p>
        <h1 className="section-title">CERTIFICATES</h1>
        <p className="section-sub">
          Nothing earned yet. Rather than pad this page out, here is exactly
          what I am working towards — and this page gets updated the moment one
          of them is real.
        </p>
      </header>

      {/* ---------- SIJIL SEBENAR (jika ada) ---------- */}
      {hasCertificates ? (
        <section className="section">
          <div className="section-head">
            <p className="eyebrow">EARNED</p>
            <h2 className="section-title">COMPLETED</h2>
          </div>

          <div className="cert-grid">
            {certificates.map((cert) => (
              <article className="cert-card is-real" key={cert.title}>
                <p className="cert-seal" aria-hidden="true">★</p>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer} · {cert.year}</p>
                <p className="cert-note">{cert.note}</p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="section">
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">STATUS.TXT</span>
            </div>

            <div className="win-body">
              <h2 className="edu-school">NO CERTIFICATES YET</h2>
              <p className="skill-desc">
                I am early in this path and I have not sat for any certification
                exams. When I do, they will appear here with the issuer, the
                date and a verification link — nothing before then.
              </p>

              <div className="btn-row">
                <Link className="btn btn-primary" href="/projects">
                  SEE WHAT I HAVE BUILT INSTEAD →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- SASARAN ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">THE PLAN</p>
          <h2 className="section-title">WORKING TOWARDS</h2>
          <p className="section-sub">
            These are targets, not achievements. Each card stays marked COMING
            SOON until it is genuinely earned.
          </p>
        </div>

        <div className="cert-grid">
          {targets.map((target) => (
            <article className="cert-card" key={target.title}>
              <span className="cert-flag">COMING SOON</span>

              <p className="cert-seal" aria-hidden="true">?</p>
              <h3 className="cert-title">{target.title}</h3>
              <p className="cert-issuer">{target.issuer}</p>
              <p className="cert-note">
                Not started. Will be updated here once earned.
              </p>
            </article>
          ))}
        </div>

        <p className="note">
          Certificates matter, but I care more about being able to explain what
          I built. The projects page is the honest version of my progress.
        </p>
      </section>
    </>
  );
}