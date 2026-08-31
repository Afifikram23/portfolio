// ============================================================
// HALAMAN BUTIRAN SETIAP PROJEK — "/projects/<slug>"
// Fail: app/projects/[slug]/page.tsx
//
// Halaman ini dijana automatik daripada app/projects/projects.ts.
// Satu objek = satu halaman.
//
// NOTA PENTING: guna .find() + semakan !project, BUKAN projects[index].
// Projek ini menghidupkan noUncheckedIndexedAccess, jadi capaian
// melalui nombor kedudukan dianggap "mungkin undefined".
//
// Kad "COMING SOON" (placeholder) sengaja TIDAK dapat halaman di
// sini — kita guna realProjects, bukan projects. Kalau seseorang
// taip alamatnya, mereka dapat halaman 404 yang betul.
//
// Butang sebelum/seterusnya bergerak dalam track yang sama sahaja,
// supaya turutan roadmap tidak bercampur dengan projek sokongan.
//
// Navbar dan footer TIDAK ditulis di sini — app/layout.tsx
// sudah menyediakannya untuk semua halaman.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { realProjects, type Category } from "../projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Setiap kategori ada warnanya sendiri supaya senang dibeza.
function categoryClass(category: Category) {
  if (category === "WEB DEVELOPMENT") {
    return "cat-tag is-web";
  }
  if (category === "DATABASES") {
    return "cat-tag is-data";
  }
  return "cat-tag is-cloud";
}

export function generateStaticParams() {
  return realProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = realProjects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = realProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Jiran diambil dari track yang sama sahaja.
  const siblings = realProjects.filter((item) => item.track === project.track);
  const index = siblings.findIndex((item) => item.slug === slug);
  const prev = index > 0 ? siblings[index - 1] : null;
  const next = index < siblings.length - 1 ? siblings[index + 1] : null;

  const onRoadmap = project.track === "roadmap";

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
          <Link
            className="detail-nav-link"
            href={onRoadmap ? "/roadmap" : "/projects"}
          >
            ◀ {onRoadmap ? "BACK TO ROADMAP" : "ALL PROJECTS"}
          </Link>
          <span className={statusClass}>{project.status}</span>
        </div>

        <p className="eyebrow" style={{ marginTop: "18px" }}>
          {project.phase}
        </p>
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-summary">{project.summary}</p>

        <div className="tag-row">
          <span className={categoryClass(project.category)}>
            {project.category}
          </span>
        </div>

        <div className="btn-row">
          {project.repo ? (
            <a
              className="btn btn-ghost"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▸ VIEW GITHUB REPO
            </a>
          ) : (
            <span className="btn">REPO COMING SOON</span>
          )}

          <Link className="btn btn-ghost" href="/projects">
            ALL PROJECTS
          </Link>
        </div>
      </header>

      <div className="detail-grid">
        <section className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">WHAT I WILL BUILD</span>
          </div>

          <div className="win-body">
            <ul className="goal-list">
              {project.goals.map((goal) => (
                <li className="goal-item" key={goal}>
                  <span className="goal-mark" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">TOOLS USED</span>
          </div>

          <div className="win-body">
            <ul className="stack-list">
              {project.stack.map((tool) => (
                <li className="tag" key={tool}>
                  {tool}
                </li>
              ))}
            </ul>

            <p className="note">
              Notes and the repository link get added here once the project is
              actually finished.
            </p>
          </div>
        </aside>
      </div>

      <nav className="detail-nav">
        {prev ? (
          <Link className="detail-nav-link" href={`/projects/${prev.slug}`}>
            ◀ PREVIOUS: {prev.title}
          </Link>
        ) : (
          <span className="detail-nav-link">
            ◀ {onRoadmap ? "START OF ROADMAP" : "FIRST PROJECT"}
          </span>
        )}

        <span className="detail-nav-spacer" />

        {next ? (
          <Link className="detail-nav-link" href={`/projects/${next.slug}`}>
            NEXT: {next.title} ▶
          </Link>
        ) : (
          <span className="detail-nav-link">
            {onRoadmap ? "END OF ROADMAP" : "LAST PROJECT"} ▶
          </span>
        )}
      </nav>
    </>
  );
}