import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found | AFIF LABS" };
  }

  return {
    title: `${project.title} | AFIF LABS`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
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
    <div className="site">
      <header className="proj-back">
        <div className="proj-back-inner">
          <Link className="back-link" href="/">
            ◀ BACK TO AFIF LABS
          </Link>

          <span className="back-slug">/projects/{project.slug}</span>
        </div>
      </header>

      <main className="page proj-page">
        <section className="proj-head">
          <p className="section-label">{project.phase}</p>

          <h1 className="proj-title">{project.title}</h1>

          <p className={statusClass}>{project.status}</p>

          <p className="proj-summary">{project.summary}</p>

          {project.repo ? (
            <a
              className="btn btn-teal"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              ▸ VIEW GITHUB REPO
            </a>
          ) : (
            <span className="btn btn-dead">REPO COMING SOON</span>
          )}
        </section>

        <section className="proj-grid">
          <div className="window">
            <div className="window-bar">
              <span>WHAT I WILL BUILD</span>

              <span className="window-btns">
                <i />
                <i />
                <i />
              </span>
            </div>

            <div className="goal-body">
              <ul className="goal-list">
                {project.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="links-panel">
            <div className="window-bar bar-purple">
              <span>TOOLS USED</span>
              <i className="win-box" />
            </div>

            <div className="stack-body">
              <ul className="stack-tags">
                {project.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <nav className="proj-nav">
          {prev ? (
            <Link className="nav-card" href={`/projects/${prev.slug}`}>
              <span className="nav-dir">◀ PREVIOUS</span>
              <strong>{prev.title}</strong>
            </Link>
          ) : (
            <span className="nav-card is-empty">
              <span className="nav-dir">◀ PREVIOUS</span>
              <strong>START OF ROADMAP</strong>
            </span>
          )}

          {next ? (
            <Link className="nav-card nav-right" href={`/projects/${next.slug}`}>
              <span className="nav-dir">NEXT ▶</span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <span className="nav-card nav-right is-empty">
              <span className="nav-dir">NEXT ▶</span>
              <strong>END OF ROADMAP</strong>
            </span>
          )}
        </nav>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="proj-foot">
            <Link className="btn btn-orange" href="/#roadmap">
              ◀ BACK TO THE ROADMAP
            </Link>

            <span>© 1998–2026 AFIF LABS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}