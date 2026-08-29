// ============================================================
// HALAMAN UTAMA — "/"
// Fail: app/page.tsx
// ============================================================

import Link from "next/link";

import CrtTyper from "./components/CrtTyper";
import { site } from "./site";
import { skills } from "./skills/skills";
import { projects } from "./projects/projects";

export default function HomePage() {
  // Empat kemahiran pertama sahaja untuk pratonton di halaman utama.
  const preview = skills.slice(0, 4);

  // Cari projek yang sedang berjalan (kalau ada).
  const active = projects.find((item) => item.status === "IN PROGRESS");
  const done = projects.filter((item) => item.status === "DONE").length;

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">CLOUD / DEVOPS IN TRAINING</p>

          <h1 className="hero-title">
            Hey, I&apos;m Afif<span className="dot">.</span>
          </h1>

          <p className="hero-lead">{site.intro}</p>

          <p className="hero-note">
            Computer engineering student. I learn by building things that
            actually run — servers, containers, pipelines — and I write down
            every step here.
          </p>

          <div className="btn-row">
            <Link className="btn btn-primary" href="/projects">
              ▶ VIEW MY ROADMAP
            </Link>
            <Link className="btn btn-ghost" href="/projects">
              VIEW PROJECTS
            </Link>
          </div>
        </div>

        {/* ---------- ILUSTRASI CRT (semuanya CSS) ---------- */}
        <div className="hero-art">
          <div className="starburst" aria-hidden="true" />

          <div className="crt-wrap">
            <div className="crt" aria-hidden="true">
              <div className="crt-screen">
                <div className="crt-lines" />
                {/* Teks terminal ditaip sendiri — lihat
                    app/components/CrtTyper.tsx untuk ubah ayatnya. */}
                <CrtTyper />
              </div>

              <div className="crt-knobs">
                <span className="crt-knob" />
                <span className="crt-knob is-yellow" />
                <span className="crt-brand">AFIF LABS</span>
              </div>
            </div>

            <div className="crt-stand" aria-hidden="true" />
            <div className="crt-base" aria-hidden="true" />

            <div className="rig" aria-hidden="true">
              <div className="tower">
                <div className="tower-vent" />
                <div className="tower-slot" />
                <div className="tower-btn" />
              </div>

              <div className="keyboard">
                <div className="key-row" />
                <div className="key-row" />
                <div className="key-row" />
              </div>
            </div>

            <p className="res-badge">
              BEST RUN ON
              <br />
              LINUX
              <br />
              KERNEL 6.x
            </p>
          </div>
        </div>
      </section>

      {/* ---------- RAIL ---------- */}
      <div className="rail">
        <span className="rail-item">LINUX</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">CONTAINERS</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">CI/CD</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">AWS</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">TERRAFORM</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">AUTOMATE EVERYTHING</span>
      </div>

      {/* ---------- PRATONTON KEMAHIRAN ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2 className="section-title">SKILLS</h2>
          <p className="section-sub">
            The stack I am building, one layer at a time. Nothing here is
            claimed as mastered — the status is always honest.
          </p>
        </div>

        <div className="mini-grid">
          {preview.map((skill) => (
            <article className="mini-card" key={skill.name}>
              <p className="mini-icon" aria-hidden="true">
                {skill.icon}
              </p>
              <h3 className="mini-name">{skill.name}</h3>
              <p className="mini-desc">{skill.desc}</p>
              <div className="tag-row">
                <span className="tag">{skill.level}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="btn-row">
          <Link className="btn btn-yellow" href="/skills">
            SEE ALL SKILLS →
          </Link>
        </div>
      </section>

      {/* ---------- STATUS SEMASA ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">STATUS.LOG</p>
          <h2 className="section-title">RIGHT NOW</h2>
        </div>

        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">CURRENT_STATUS.TXT</span>
          </div>

          <div className="win-body">
            <div className="now-panel">
              <div className="now-item">
                <p className="now-label">LEARNING</p>
                <p className="now-value">Linux &amp; the terminal</p>
                <p className="now-text">
                  Getting comfortable on Ubuntu Server before moving up the
                  stack.
                </p>
              </div>

              <div className="now-item">
                <p className="now-label">BUILDING</p>
                <p className="now-value">
                  {active ? active.title : "Next project loading"}
                </p>
                <p className="now-text">
                  {active
                    ? active.summary
                    : "Picking up the next project on the roadmap."}
                </p>
              </div>

              <div className="now-item">
                <p className="now-label">ROADMAP</p>
                <p className="now-value">
                  {done} / {projects.length} done
                </p>
                <p className="now-text">
                  Five projects that take me from a bare Linux box to a full
                  cloud setup.
                </p>
              </div>
            </div>

            <p className="note">
              This page is updated as I go. If a status looks out of date, the
              project pages have the details.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT RINGKAS ---------- */}
      <section className="home-contact">
        <div>
          <h2 className="home-contact-title">LET&apos;S TALK.</h2>
          <p className="home-contact-text">
            Looking for an internship or junior role in cloud and DevOps. My
            email is right here — copy it, no forms involved.
          </p>
          <p className="home-contact-email">{site.email}</p>
        </div>

        <div className="btn-row">
          <Link className="btn btn-yellow" href="/contact">
            CONTACT PAGE →
          </Link>
        </div>
      </section>
    </>
  );
}