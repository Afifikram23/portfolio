// ============================================================
// HALAMAN BUTIRAN PROJEK — "/projects/<slug>"
// Fail: app/projects/[slug]/page.tsx
//
// Satu fail ini menjana kelima-lima halaman projek secara automatik,
// berdasarkan data dalam projects.ts.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projects } from "../projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Beritahu Next.js semua alamat yang perlu dibina awal-awal.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Tajuk tab browser untuk setiap projek.
export async function generateMetadata(
  props: PageProps
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage(props: PageProps) {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  let statusClass = "status-pill";
  if (project.status === "DONE") {
    statusClass = "status-pill is-done";
  } else if (project.status === "IN PROGRESS") {
    statusClass = "status-pill is-active";
  }

  return (
    <>
      <header className="detail-head">
        <div className="detail-meta">
          <span className="eyebrow">{project.phase}</span>
          <span className={statusClass}>{project.status}</span>
        </div>

        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-summary">{project.summary}</p>
      </header>

      <div className="detail-grid">
        {/* ---------- MATLAMAT ---------- */}
        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">GOALS.TXT</span>
          </div>

          <div className="win-body">
            <div className="goal-list">
              {project.goals.map((goal) => (
                <p className="goal-item" key={goal}>
                  <span className="goal-mark" aria-hidden="true" />
                  {goal}
                </p>
              ))}
            </div>

            <p className="note">
              This is the plan for the project. As I work through it, this page
              gets updated with what actually happened.
            </p>
          </div>
        </div>

        {/* ---------- TECH STACK ---------- */}
        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">STACK.TXT</span>
          </div>

          <div className="win-body">
            <div className="stack-list">
              {project.stack.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>

            <p className="foot-label" style={{ marginTop: "22px" }}>
              REPOSITORY
            </p>

            {project.repo ? (
              <p className="contact-link">
                <a href={project.repo} target="_blank" rel="noopener noreferrer">
                  VIEW ON GITHUB ↗
                </a>
              </p>
            ) : (
              <p className="cert-note">
                Not published yet. The link goes up once the project is running.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ---------- NAVIGASI PROJEK ---------- */}
      <nav className="detail-nav">
        {prev ? (
          <Link className="detail-nav-link" href={`/projects/${prev.slug}`}>
            ← {prev.title}
          </Link>
        ) : (
          <span className="detail-nav-spacer" />
        )}

        <Link className="detail-nav-link" href="/projects">
          ALL PROJECTS
        </Link>

        {next ? (
          <Link className="detail-nav-link" href={`/projects/${next.slug}`}>
            {next.title} →
          </Link>
        ) : (
          <span className="detail-nav-spacer" />
        )}
      </nav>
    </>
  );
}