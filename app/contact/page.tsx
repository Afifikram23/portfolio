// ============================================================
// HALAMAN CONTACT — "/contact"
// Fail: app/contact/page.tsx
//
// Emel dipapar sebagai teks biasa yang boleh dipilih dan disalin.
// Tiada butang mailto, tiada borang — ikut permintaan Afif.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { site } from "../site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Afif Ikram — email, GitHub and LinkedIn.",
};

export default function ContactPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">SAY HELLO</p>
        <h1 className="section-title">CONTACT</h1>
        <p className="section-sub">
          Open to internship and junior roles in cloud, DevOps and platform
          engineering. Also happy to talk if you are learning the same things.
        </p>
      </header>

      <section className="section">
        <div className="contact-grid">
          {/* ---------- BUTIRAN ---------- */}
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">CONTACT.TXT</span>
            </div>

            <div className="win-body">
              <div className="contact-row">
                <p className="contact-label">EMAIL</p>
                <p className="contact-value">{site.email}</p>
                <p className="contact-hint">
                  Select the text above and copy it. This is the fastest way to
                  reach me.
                </p>
              </div>

              <div className="contact-row">
                <p className="contact-label">GITHUB</p>
                <p className="contact-link">
                  <a href={site.github} target="_blank" rel="noopener noreferrer">
                    {site.github} ↗
                  </a>
                </p>
                <p className="contact-hint">
                  Every project on my roadmap ends up here.
                </p>
              </div>

              <div className="contact-row">
                <p className="contact-label">LINKEDIN</p>
                <p className="contact-link">
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    {site.linkedin} ↗
                  </a>
                </p>
                <p className="contact-hint">
                  For anything more formal, or if you would rather message me
                  there.
                </p>
              </div>

              <div className="contact-row">
                <p className="contact-label">THIS WEBSITE</p>
                <p className="contact-link">
                  <a href={site.repo} target="_blank" rel="noopener noreferrer">
                    {site.repo} ↗
                  </a>
                </p>
                <p className="contact-hint">
                  Built from scratch with Next.js and plain CSS. Have a look
                  around the code.
                </p>
              </div>
            </div>
          </div>

          {/* ---------- APA YANG SAYA CARI ---------- */}
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">LOOKING_FOR.TXT</span>
            </div>

            <div className="win-body">
              <h2 className="edu-school">WHAT I AM LOOKING FOR</h2>

              <div className="goal-list" style={{ marginTop: "18px" }}>
                <p className="goal-item">
                  <span className="goal-mark" aria-hidden="true" />
                  An internship or junior role in cloud, DevOps or platform
                  engineering
                </p>
                <p className="goal-item">
                  <span className="goal-mark" aria-hidden="true" />
                  A team where I can learn from engineers with more experience
                  than me
                </p>
                <p className="goal-item">
                  <span className="goal-mark" aria-hidden="true" />
                  Work involving Linux, containers, automation or infrastructure
                </p>
              </div>

              <p className="note">
                I am a student, so I am upfront about where I am: strong
                fundamentals, a clear roadmap, and a habit of documenting
                everything I build.
              </p>

              <div className="btn-row">
                <Link className="btn btn-primary" href="/projects">
                  SEE MY PROJECTS →
                </Link>
                <Link className="btn btn-ghost" href="/about">
                  ABOUT ME
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}