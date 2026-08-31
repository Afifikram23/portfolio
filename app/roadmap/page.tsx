// ============================================================
// HALAMAN CLOUD & DEVOPS ROADMAP — "/roadmap"
// Fail: app/roadmap/page.tsx
//
// Inilah halaman identiti tapak ini: lima projek, satu turutan,
// status jujur untuk setiap satu.
//
// Semua data datang dari app/projects/projects.ts. Halaman ini
// hanya papar projek yang bertanda track: "roadmap", jadi projek
// sokongan (web, pangkalan data) tidak mengganggu turutan.
//
// Antara setiap peringkat ada langkah "UPDATE PORTFOLIO" — itu
// peringatan bahawa setiap projek yang siap mesti didokumentasi
// di tapak ini sebelum bergerak ke peringkat seterusnya.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import { roadmapProjects, type Status } from "../projects/projects";

export const metadata: Metadata = {
  title: "Cloud & DevOps Roadmap",
  description:
    "Five projects in sequence, from a bare Linux server to a full cloud and DevOps platform — with an honest status for each stage.",
};

// Tukar status kepada nama kelas CSS yang betul.
function statusClass(status: Status) {
  if (status === "DONE") {
    return "status-pill is-done";
  }
  if (status === "IN PROGRESS") {
    return "status-pill is-active";
  }
  return "status-pill";
}

// Satu ayat pendek untuk setiap status, supaya pil itu bermakna.
function statusNote(status: Status) {
  if (status === "DONE") {
    return "Built, documented and pushed.";
  }
  if (status === "IN PROGRESS") {
    return "Working on this right now.";
  }
  return "Queued. Not started yet.";
}

export default function RoadmapPage() {
  const total = roadmapProjects.length;
  const done = roadmapProjects.filter((item) => item.status === "DONE").length;
  const active = roadmapProjects.find((item) => item.status === "IN PROGRESS");

  // Lebar bar kemajuan keseluruhan, dikira dari projek yang siap.
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">CLOUD &amp; DEVOPS ROADMAP</p>
        <h1 className="section-title">THE ROADMAP</h1>
        <p className="section-sub">
          Five projects, in order. Each one stands on the one before it — from
          a single Linux box all the way to infrastructure that provisions and
          deploys itself. Every status below is honest; nothing is marked done
          until it is built and pushed.
        </p>
      </header>

      {/* ---------- RINGKASAN KEMAJUAN ---------- */}
      <section className="section">
        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">PROGRESS.LOG</span>
          </div>

          <div className="win-body">
            <div className="rm-summary">
              <div className="rm-stat">
                <p className="rm-stat-label">STAGES COMPLETE</p>
                <p className="rm-stat-value">
                  {done} / {total}
                </p>
              </div>

              <div className="rm-stat">
                <p className="rm-stat-label">CURRENTLY BUILDING</p>
                <p className="rm-stat-value is-small">
                  {active ? active.title : "Between stages"}
                </p>
              </div>

              <div className="rm-stat">
                <p className="rm-stat-label">END GOAL</p>
                <p className="rm-stat-value is-small">
                  Cloud &amp; DevOps engineer
                </p>
              </div>
            </div>

            <div
              className="bar rm-bar"
              role="img"
              aria-label={`Roadmap progress: ${done} of ${total} stages complete`}
            >
              <div className="bar-fill" style={{ width: `${percent}%` }} />
            </div>

            <p className="note">
              This bar only counts finished projects. It will sit at{" "}
              {percent}% until stage one is genuinely done.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- PERINGKAT ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">STAGE BY STAGE</p>
          <h2 className="section-title">FIVE PROJECTS</h2>
          <p className="section-sub">
            Open any stage to read what it involves, which tools it uses, and
            what counts as finished.
          </p>
        </div>

        <ol className="rm-list">
          {roadmapProjects.map((project, index) => {
            const isLast = index === roadmapProjects.length - 1;

            return (
              <li className="rm-item" key={project.slug}>
                <Link className="rm-step" href={`/projects/${project.slug}`}>
                  <span className="rm-num" aria-hidden="true">
                    {index + 1}
                  </span>

                  <span className="rm-body">
                    <span className="rm-top">
                      <span className="rm-phase">{project.phase}</span>
                      <span className={statusClass(project.status)}>
                        {project.status}
                      </span>
                    </span>

                    <span className="rm-title">{project.title}</span>
                    <span className="rm-summary-text">{project.summary}</span>

                    <span className="rm-status-note">
                      {statusNote(project.status)}
                    </span>

                    <span className="tag-row">
                      {project.stack.map((tool) => (
                        <span className="tag" key={tool}>
                          {tool}
                        </span>
                      ))}
                    </span>

                    <span className="rm-open">OPEN CASE STUDY →</span>
                  </span>
                </Link>

                {/* Langkah penghubung antara peringkat. Bukan projek —
                    sebab itu ia tidak boleh diklik. */}
                {isLast ? null : (
                  <div className="rm-update" aria-hidden="true">
                    <span className="rm-update-mark">↓</span>
                    <span className="rm-update-text">
                      UPDATE PORTFOLIO — write it up, push the repo, move on
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <p className="note">
          After the fifth project the roadmap does not end — it restarts at a
          harder level. Monitoring, cost control and security are the ones I
          already know are waiting.
        </p>

        <div className="btn-row">
          <Link className="btn btn-primary" href="/projects">
            SEE ALL PROJECTS →
          </Link>
          <Link className="btn btn-ghost" href="/skills">
            SKILLS BEHIND THIS
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </>
  );
}