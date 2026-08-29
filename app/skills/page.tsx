// ============================================================
// HALAMAN SKILLS — "/skills"
// Fail: app/skills/page.tsx
//
// Halaman ini tak simpan apa-apa data sendiri. Ia hanya baca
// senarai dari skills.ts dan paparkannya.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { skills, levelStyle } from "./skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The cloud and DevOps stack Afif Ikram is building: Linux, networking, Docker, CI/CD, AWS, Terraform, Git and GitHub.",
};

export default function SkillsPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">THE STACK</p>
        <h1 className="section-title">SKILLS</h1>
        <p className="section-sub">
          Everything below has an honest status attached to it. I would rather
          show exactly where I am than claim a level I cannot back up in an
          interview.
        </p>
      </header>

      <section className="section">
        <div className="skill-grid">
          {skills.map((skill) => {
            const style = levelStyle(skill.level);

            return (
              <article className="skill-card" key={skill.name}>
                <div className="skill-top">
                  <p className="skill-icon" aria-hidden="true">
                    {skill.icon}
                  </p>
                  <h2 className="skill-name">{skill.name}</h2>
                </div>

                <p className="skill-desc">{skill.desc}</p>

                <div className="tag-row">
                  {skill.topics.map((topic) => (
                    <span className="tag" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="bar">
                  <div
                    className={style.className}
                    style={{ width: style.width }}
                  />
                </div>

                <div className="skill-foot">
                  <span>{skill.level}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* ---------- LEGEND ---------- */}
        <div className="legend">
          <span className="legend-item">
            <span className="legend-swatch is-turq" aria-hidden="true" />
            BASICS — I can use it and explain it
          </span>
          <span className="legend-item">
            <span className="legend-swatch is-yellow" aria-hidden="true" />
            LEARNING NOW — actively working on it
          </span>
          <span className="legend-item">
            <span className="legend-swatch is-pink" aria-hidden="true" />
            NEXT UP — queued on the roadmap
          </span>
        </div>
      </section>

      {/* ---------- SAMBUNGAN KE PROJEK ---------- */}
      <section className="section">
        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">HOW_I_LEARN.TXT</span>
          </div>

          <div className="win-body">
            <p className="prose">
              Every skill on this page is tied to a project on my roadmap. I do
              not mark something as learned because I watched a course — I mark
              it once I have built something with it and can explain how it
              works.
            </p>

            <div className="btn-row">
              <Link className="btn btn-primary" href="/projects">
                SEE THE PROJECTS →
              </Link>
              <Link className="btn btn-ghost" href="/about">
                MORE ABOUT ME
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}