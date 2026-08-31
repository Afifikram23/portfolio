// ============================================================
// HALAMAN CERTIFICATES — "/certificates"
// Fail: app/certificates/page.tsx
//
// Selagi array `certificates` dalam certificates.ts kosong,
// halaman ini papar satu mesej "empty state" sahaja. Tiada nama
// sijil, penerbit, tarikh, lencana atau pautan pengesahan direka.
//
// Bila Afif dapat sijil sebenar, tambah objek dalam
// app/certificates/certificates.ts — halaman ini bertukar
// sendiri kepada grid sijil. Tak perlu ubah fail ini.
//
// Bahagian "WORKING TOWARDS" di bawah ialah senarai SASARAN,
// bukan pencapaian. Kalau Afif mahu halaman ini benar-benar
// kosong, padam seksyen terakhir dalam fail ini.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { certificates, targets } from "./certificates";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Verified learning milestones for Afif Ikram on the path to cloud and DevOps engineering.",
};

export default function CertificatesPage() {
  const hasCertificates = certificates.length > 0;

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">CREDENTIALS</p>
        <h1 className="section-title">CERTIFICATES</h1>
        <p className="section-sub">
          Only verified, completed certifications appear on this page.
        </p>
      </header>

      {hasCertificates ? (
        /* ---------- SIJIL SEBENAR ---------- */
        <section className="section">
          <div className="section-head">
            <p className="eyebrow">EARNED</p>
            <h2 className="section-title">COMPLETED</h2>
          </div>

          <div className="cert-grid">
            {certificates.map((cert) => (
              <article className="cert-card is-real" key={cert.title}>
                <p className="cert-seal" aria-hidden="true">
                  ★
                </p>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">
                  {cert.issuer} · {cert.year}
                </p>
                <p className="cert-note">{cert.note}</p>

                {cert.url ? (
                  <p className="contact-link">
                    <a href={cert.url} target="_blank" rel="noopener noreferrer">
                      VERIFY ↗
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : (
        /* ---------- KEADAAN KOSONG ---------- */
        <section className="section">
          <div className="win empty-win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">STATUS.TXT</span>
            </div>

            <div className="win-body empty-body">
              <p className="empty-mark" aria-hidden="true">
                ▚
              </p>

              <h2 className="empty-title">IN PROGRESS</h2>

              <p className="empty-text">
                Certificates are currently in progress. This page will be
                updated as I complete verified learning milestones.
              </p>

              <div className="btn-row">
                <Link className="btn btn-primary" href="/roadmap">
                  SEE WHAT I AM BUILDING INSTEAD →
                </Link>
                <Link className="btn btn-ghost" href="/skills">
                  VIEW SKILLS
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- SASARAN (bukan pencapaian) ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">THE PLAN</p>
          <h2 className="section-title">WORKING TOWARDS</h2>
          <p className="section-sub">
            Targets only — none of these have been attempted or earned yet.
            They are listed as plain text on purpose, so nothing on this page
            can be mistaken for a credential.
          </p>
        </div>

        <div className="chip-list">
          {targets.map((target) => (
            <span className="tag" key={target.title}>
              {target.title}
            </span>
          ))}
        </div>

        <p className="note">
          Certificates matter, but I care more about being able to explain what
          I built. The roadmap is the honest version of my progress.
        </p>
      </section>
    </>
  );
}