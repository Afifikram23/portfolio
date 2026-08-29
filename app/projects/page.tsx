// ============================================================
// HALAMAN PROJECTS — "/projects"
// Fail: app/projects/page.tsx
//
// Setiap kad di sini adalah link ke halaman butiran projek itu,
// iaitu /projects/<slug>. Semua data datang dari projects.ts.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { projects, type Status } from "./projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The five-project roadmap Afif Ikram is working through, from a bare Linux server to a full cloud and DevOps platform.",
};

// Tukar status projek kepada nama kelas CSS yang betul.
function pillClass(status: Status) {
  if (status === "DONE") {
    return "status-pill is-done";
  }
  if (status === "IN PROGRESS") {
    return "status-pill is-active";
  }
  return "status-pill";
}

export default function ProjectsPage() {
  const done = projects.filter((item) => item.status === "DONE").length;

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">ROADMAP.TXT</p>
        <h1 className="section-title">PROJECTS</h1>
        <p className="section-sub">
          Five projects that take me from a bare Linux server all the way to a
          working cloud setup. Each one builds on the one before it. Click any
          card for the full plan.
        </p>
      </header>

      <section className="section">
        <div className="rail">
          <span className="rail-item">
            PROGRESS: {done} / {projects.length} COMPLETE
          </span>
          <span className="rail-sep">◆</span>
          <span className="rail-item">STATUS UPDATED AS I GO</span>
        </div>

        <div className="proj-list" style={{ marginTop: "26px" }}>
          {projects.map((project, index) => (
            <Link
              className="proj-card"
              href={`/projects/${project.slug}`}
              key={project.slug}
            >
              <span className="proj-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>
                <span className="proj-phase">{project.phase}</span>
                <span className="proj-title">{project.title}</span>
                <span className="proj-summary">{project.summary}</span>

                <span className="tag-row">
                  {project.stack.map((tool) => (
                    <span className="tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </span>
              </span>

              <span className="proj-side">
                <span className={pillClass(project.status)}>
                  {project.status}
                </span>
                <span className="proj-go">OPEN →</span>
              </span>
            </Link>
          ))}
        </div>

        <p className="note">
          No repository links yet — I add them as each project goes public. I
          would rather show nothing than link to something that does not exist.
        </p>
      </section>
    </>
  );
}