import Link from "next/link";
import { projects, type Status } from "./projects/projects";

const GITHUB = "https://github.com/Afifikram23";
const LINKEDIN = "https://www.linkedin.com/in/afif-ikram-a153b527a";
const SITE_REPO = "https://github.com/Afifikram23/portfolio";

function stageClass(status: Status) {
  if (status === "IN PROGRESS") return "stage-status is-active";
  if (status === "DONE") return "stage-status is-done";
  return "stage-status";
}

export default function Home() {
  return (
    <div className="site">
      <header className="navbar">
        <div className="nav-inner">
          <a className="brand" href="#top">
            <span className="brand-icon">◉</span>
            <span className="brand-text">
              AFIF
              <br />
              LABS
            </span>
          </a>

          <nav className="nav-links">
            <a className="is-active" href="#top">HOME</a>
            <a href="#roadmap">ROADMAP</a>
            <a href="#skills">SKILLS</a>
            <a href="#projects">PROJECTS</a>
            <a href="#contact">CONTACT</a>
          </nav>

          <a className="nav-enter" href="#contact">ENTER</a>
        </div>
      </header>

      <main className="page" id="top">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 className="hero-title">
                <span className="t-orange">AFIF</span>{" "}
                <span className="t-teal">LABS</span>
              </h1>

              <p className="hero-tagline">
                FROM BARE METAL TO THE CLOUD.
                <br />
                ONE PROJECT AT A TIME.
              </p>

              <div className="hero-buttons">
                <a className="btn btn-teal" href="#roadmap">
                  ▶ VIEW ROADMAP
                </a>
                <a className="btn btn-ghost" href="#projects">
                  SEE PROJECTS
                </a>
              </div>

              <div className="hero-note">
                <span className="hero-note-icon">◍</span>
                <span>
                  BUILDING TOWARDS
                  <br />
                  CLOUD &amp; DEVOPS ENGINEERING.
                </span>
              </div>
            </div>

            <div className="hero-art">
              <div className="burst" aria-hidden="true" />

              <span className="sparkle sparkle-1">✦</span>
              <span className="sparkle sparkle-2">✦</span>
              <span className="sparkle sparkle-3">✦</span>

              <div className="crt">
                <div className="crt-body">
                  <div className="crt-screen">
                    <div className="crt-window">
                      <span className="crt-folder" />
                      <span className="crt-filename">deploy.sh</span>
                    </div>
                    <span className="crt-cursor">➤</span>
                  </div>

                  <div className="crt-controls">
                    <span className="crt-vent" />
                    <span className="crt-knob" />
                    <span className="crt-knob knob-teal" />
                  </div>
                </div>

                <div className="crt-tower">
                  <span className="crt-slot" />
                  <span className="crt-led" />
                </div>

                <div className="crt-keyboard" />
              </div>

              <p className="res-badge">
                BEST RUN ON
                <strong>LINUX</strong>
                KERNEL 6.x
              </p>
            </div>

            <aside className="rail">
              <a href="#top"><span>⌂</span>HOME</a>
              <a href="#roadmap"><span>◎</span>ROADMAP</a>
              <a href="#projects"><span>◈</span>PROJECTS</a>
              <a href="#contact"><span>✉</span>CONTACT</a>
            </aside>
          </div>
        </section>

        <section className="hello-strip">
          <div className="hello-left">
            <span className="hello-face">☺</span>
            <span className="hello-word">HELLO!</span>
          </div>

          <p className="hello-text">
            I am learning cloud and DevOps engineering by building real
            infrastructure, one project at a time.
          </p>

          <ul className="hello-badges">
            <li>
              <span className="badge-icon i-teal">{">_"}</span>
              <span>LINUX<br />SERVERS</span>
            </li>
            <li>
              <span className="badge-icon i-blue">◱</span>
              <span>DOCKER<br />CONTAINERS</span>
            </li>
            <li>
              <span className="badge-icon i-purple">⚙</span>
              <span>CI/CD<br />PIPELINES</span>
            </li>
            <li>
              <span className="badge-icon i-yellow">☁</span>
              <span>AWS +<br />TERRAFORM</span>
            </li>
          </ul>
        </section>

        <section className="about" id="roadmap">
          <p className="section-label">01 / MY ROADMAP</p>

          <h2>
            FROM ZERO TO
            <br />
            CLOUD ENGINEER.
          </h2>

          <div className="about-grid">
            <div className="about-copy">
              <p className="about-text">
                I am Afif, based in Malaysia, working towards becoming a cloud
                and DevOps engineer. Rather than collecting certificates, I am
                learning by building each layer of a real system myself.
              </p>

              <p className="about-text">
                The plan is a set of five projects. Each one adds a skill I will
                need on the job: Linux servers, containers, automated pipelines,
                infrastructure as code, and finally a full platform that ties it
                all together.
              </p>

              <p className="about-text">
                Every phase gets its own page here, with what I set out to
                build, the tools I used, and a link to the code. Click any stage
                to open it.
              </p>

              <a className="btn btn-teal" href="#contact">
                GET IN TOUCH
              </a>
            </div>

            <div className="roadmap-panel">
              <div className="window-bar bar-purple">
                <span>ROADMAP.TXT</span>
                <i className="win-box" />
              </div>

              <ol className="roadmap">
                {projects.map((project, i) => (
                  <li key={project.slug}>
                    <Link className="stage" href={`/projects/${project.slug}`}>
                      <span className="stage-num">{i + 1}</span>

                      <span className="stage-body">
                        <span className="stage-top">
                          <span className="stage-phase">{project.phase}</span>
                          <span className={stageClass(project.status)}>
                            {project.status}
                          </span>
                        </span>

                        <strong className="stage-title">{project.title}</strong>
                      </span>

                      <span className="stage-go">▸</span>
                    </Link>

                    {i < projects.length - 1 && (
                      <span className="road-note">↓ UPDATE PORTFOLIO ↓</span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="services" id="skills">
          <p className="section-label">02 / WHAT I AM LEARNING</p>
          <h2>FOUR PILLARS I AM BUILDING</h2>

          <div className="card-grid">
            <article className="win-card">
              <div className="win-bar">
                <span>LINUX</span>
                <i className="win-box" />
              </div>
              <div className="win-body">
                <div className="win-icon icon-orange">{">_"}</div>
                <p>
                  Servers, permissions, networking and shell scripting from the
                  command line up.
                </p>
              </div>
            </article>

            <article className="win-card">
              <div className="win-bar">
                <span>CONTAINERS</span>
                <i className="win-box" />
              </div>
              <div className="win-body">
                <div className="win-icon icon-teal">◱</div>
                <p>
                  Packaging applications with Docker so they run the same
                  everywhere.
                </p>
              </div>
            </article>

            <article className="win-card">
              <div className="win-bar">
                <span>AUTOMATE</span>
                <i className="win-box" />
              </div>
              <div className="win-body">
                <div className="win-icon icon-yellow">⚙</div>
                <p>
                  CI/CD pipelines that build, test and deploy without manual
                  steps.
                </p>
              </div>
            </article>

            <article className="win-card">
              <div className="win-bar">
                <span>CLOUD</span>
                <i className="win-box" />
              </div>
              <div className="win-body">
                <div className="win-icon icon-red">☁</div>
                <p>
                  AWS infrastructure defined in Terraform, versioned and
                  reproducible.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="work" id="projects">
          <p className="section-label">03 / PROJECTS</p>
          <h2>PROJECT LOG</h2>

          <div className="work-grid">
            <div className="window">
              <div className="window-bar">
                <span>ALL PROJECTS</span>
                <span className="window-btns">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="window-body">
                {projects.map((project, i) => (
                  <Link
                    className="project"
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                  >
                    <span className={`project-art art-${(i % 3) + 1}`}>
                      {project.phase}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.status}</p>
                  </Link>
                ))}
              </div>
            </div>

            <aside className="links-panel">
              <div className="window-bar bar-purple">
                <span>COOL LINKS</span>
                <i className="win-box" />
              </div>

              <div className="links-body">
                <ul>
                  <li>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      ▸ GITHUB
                    </a>
                  </li>

                  <li>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                      ▸ LINKEDIN
                    </a>
                  </li>

                  <li>
                    <a href={SITE_REPO} target="_blank" rel="noopener noreferrer">
                      ▸ CODE FOR THIS SITE
                    </a>
                  </li>

                  <li><a href="#roadmap">▸ ROADMAP</a></li>
                  <li><a href="#skills">▸ SKILLS</a></li>
                </ul>

                <a className="btn btn-orange btn-full" href="#contact">
                  VIEW CONTACT
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="foot-panel">
              <h4>
                LET&apos;S BUILD
                <br />
                SOMETHING SOLID
              </h4>

              <p>
                Looking for an internship or junior role in cloud and DevOps.
              </p>

              <p>EMAIL: afifikramm@gmail.com</p>
            </div>

            <div className="foot-panel">
              <h4>FIND ME ON</h4>

              <ul className="foot-links">
                <li>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                    ▸ GITHUB
                  </a>
                </li>

                <li>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    ▸ LINKEDIN
                  </a>
                </li>
              </ul>
            </div>

            <div className="foot-panel">
              <h4>CURRENT STATUS</h4>

              <p>
                Project #1 in progress: building a Linux server lab from
                scratch.
              </p>

              <a className="btn btn-orange btn-full" href="#roadmap">
                VIEW ROADMAP
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 1998–2026 AFIF LABS</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </footer>

      <a className="to-top" href="#top" aria-label="Back to top">
        ▲
      </a>
    </div>
  );
}