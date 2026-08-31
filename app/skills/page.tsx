// ============================================================
// HALAMAN SKILLS — "/skills"
// Fail: app/skills/page.tsx
//
// Dua kumpulan, dan bezanya disengajakan:
//
//   TERAS      — Cloud & DevOps. Ada bar kemajuan dan status.
//   SOKONGAN   — web dan pangkalan data. TIADA bar, TIADA tahap,
//                sebab Afif belum tetapkan tahap untuk yang ini.
//                Kad kecil sahaja supaya jelas ia bukan tumpuan.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { skills, supportingSkills, levelStyle } from "./skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Linux, networking, Docker, Git and GitHub, CI/CD, AWS and Terraform — the core Cloud and DevOps stack, with an honest learning status for each.",
};

export default function SkillsPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">THE STACK</p>
        <h1 className="section-title">SKILLS</h1>
        <p className="section-sub">
          Cloud and DevOps is the main stack — everything in the first group
          below feeds directly into a project on the roadmap. Each item shows
          where I actually am with it. Nothing is marked as expert, because
          nothing is.
        </p>
      </header>

      {/* ---------- KEMAHIRAN TERAS ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">PRIMARY FOCUS</p>
          <h2 className="section-title">CLOUD &amp; DEVOPS</h2>
          <p className="section-sub">
            Listed in the order I am learning them, from the terminal upwards.
          </p>
        </div>

        <div className="skill-grid">
          {skills.map((skill) => {
            const style = levelStyle(skill.level);

            return (
              <article className="skill-card" key={skill.name}>
                <div className="skill-top">
                  <p className="skill-icon" aria-hidden="true">
                    {skill.icon}
                  </p>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>

                <p className="skill-desc">{skill.desc}</p>

                <div className="tag-row">
                  {skill.topics.map((topic) => (
                    <span className="tag" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>

                <div
                  className="bar"
                  role="img"
                  aria-label={`${skill.name}: ${skill.level}`}
                >
                  <div
                    className={style.className}
                    style={{ width: style.width }}
                  />
                </div>

                <p className="skill-foot">
                  <span>{skill.level}</span>
                  <span aria-hidden="true">▚</span>
                </p>
              </article>
            );
          })}
        </div>

        <div className="legend">
          <span className="legend-item">
            <span className="legend-swatch is-turq" aria-hidden="true" />
            BASICS — I can use it, still deepening
          </span>
          <span className="legend-item">
            <span className="legend-swatch is-yellow" aria-hidden="true" />
            LEARNING NOW — active focus
          </span>
          <span className="legend-item">
            <span className="legend-swatch is-pink" aria-hidden="true" />
            NEXT UP — queued on the roadmap
          </span>
        </div>

        <p className="note">
          These statuses move as I finish projects. Each project on the roadmap
          is tied to one or two of the skills above.
        </p>
      </section>

      {/* ---------- KEMAHIRAN SOKONGAN ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">SUPPORTING ONLY</p>
          <h2 className="section-title">SUPPORTING SKILLS</h2>
          <p className="section-sub">
            These are not a second career path. They exist because
            infrastructure needs something to run, and because building things
            myself is the fastest way to understand what has to be deployed.
            Deliberately shown without progress bars — I have not set a level
            for these.
          </p>
        </div>

        <div className="sup-grid">
          {supportingSkills.map((skill) => (
            <article className="sup-card" key={skill.name}>
              <p className="sup-icon" aria-hidden="true">
                {skill.icon}
              </p>

              <div>
                <h3 className="sup-name">{skill.name}</h3>
                <p className="sup-desc">{skill.desc}</p>

                <div className="tag-row">
                  {skill.topics.map((topic) => (
                    <span className="tag" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="btn-row">
          <Link className="btn btn-primary" href="/roadmap">
            SEE THE ROADMAP →
          </Link>
          <Link className="btn btn-ghost" href="/projects">
            ALL PROJECTS
          </Link>
        </div>
      </section>
    </>
  );
}