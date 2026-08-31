// ============================================================
// HALAMAN ABOUT — "/about"
// Fail: app/about/page.tsx
//
// Semua ayat di sini ditulis supaya senang Afif edit sendiri.
// Tiada pengalaman kerja, kelayakan atau sijil direka.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { site } from "../site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Afif Ikram — computer engineering student at UTeM, working towards cloud and DevOps engineering through hands-on projects.",
};

// Kursus berkaitan yang diambil di universiti.
const courses = [
  "Artificial Intelligence",
  "Machine Learning",
  "Python Programming",
  "C++",
  "Database Systems",
  "Cloud Computing",
  "Big Data",
  "Information Security",
  "Computer Pattern Recognition",
];

// Perjalanan belajar — edit teks ini bila ada perkembangan baharu.
const journey = [
  {
    title: "Started with the fundamentals",
    text: "Computer engineering coursework gave me programming, databases and networking basics. That was the floor, not the finish line.",
    now: false,
  },
  {
    title: "Found the direction: cloud and DevOps",
    text: "I enjoyed the part where software actually has to run somewhere. Servers, automation and infrastructure clicked with me more than front-end work did.",
    now: false,
  },
  {
    title: "Learning Linux properly",
    text: "Right now I am spending my time in the terminal — permissions, services, logs, SSH — because everything above it stands on this.",
    now: true,
  },
  {
    title: "Next: containers, pipelines, cloud",
    text: "Docker, then CI/CD with GitHub Actions, then AWS with Terraform. Each step becomes a project on the roadmap, documented publicly.",
    now: false,
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">WHO IS BEHIND THIS</p>
        <h1 className="section-title">ABOUT ME</h1>
        <p className="section-sub">
          A short, honest version. No buzzwords, no invented experience.
        </p>
      </header>

      <div className="section about-grid">
        {/* ---------- KIRI: cerita ---------- */}
        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">ABOUT.TXT</span>
          </div>

          <div className="win-body prose">
            <p>
              I am Afif, a computer engineering student working towards becoming
              a <strong>{site.role}</strong>.
            </p>
            <p>
              What pulled me in was the infrastructure side of software: the
              machine it runs on, how it gets deployed, and what happens when it
              breaks at two in the morning. I would rather understand the server
              than style the button.
            </p>
            <p>
              I do build web and database projects, but they are supporting
              work, not a second direction. An application is what gives
              infrastructure something to carry — something to containerise,
              deploy through a pipeline, and put on real cloud infrastructure.
              This site is one of those supporting projects, and it will
              eventually become the deployment target for my CI/CD work.
            </p>
            <p>
              I learn by building. Instead of collecting tutorials, I set myself
              a project, get it running, and write down what went wrong along
              the way. This site is where that record lives — the roadmap is
              public precisely so I have to keep it accurate.
            </p>
            <p>
              I am at the early stage and I say so openly. What I can offer
              right now is consistency, curiosity, and work you can actually go
              and inspect.
            </p>
          </div>
        </div>

        {/* ---------- KANAN: gambar + pendidikan ---------- */}
        <div className="about-side">
          {/* Gambar dilayan macam fail yang dibuka dalam tetingkap.
              Failnya: public/afif-about.jpg */}
          <figure className="win photo-win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">AFIF.JPG</span>
            </div>

            <div className="photo-body">
              <div className="id-photo is-large">
                <Image
                  className="id-img"
                  src="/afif-about.jpg"
                  alt="Afif Ikram"
                  width={800}
                  height={1000}
                />
              </div>

              <figcaption className="photo-cap">
                Melaka, Malaysia — currently living in the terminal.
              </figcaption>
            </div>
          </figure>

          <aside className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">EDUCATION</span>
            </div>

            <div className="win-body">
              <h2 className="edu-school">
                Universiti Teknikal Malaysia Melaka (UTeM)
              </h2>
              <p className="edu-degree">
                Bachelor of Computer Engineering — Faculty of Electronics and
                Computer Engineering
              </p>

              <div className="edu-meta">
                <p>
                  <strong>Location:</strong> Melaka, Malaysia
                </p>
                <p>
                  <strong>Expected graduation:</strong> 2028
                </p>
                <p>
                  <strong>Current CGPA:</strong> 3.45 / 4.00
                </p>
              </div>

              <p className="foot-label" style={{ marginTop: "20px" }}>
                RELATED COURSEWORK
              </p>
              <div className="chip-list">
                {courses.map((course) => (
                  <span className="tag" key={course}>
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ---------- PERJALANAN BELAJAR ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">HOW I GOT HERE</p>
          <h2 className="section-title">LEARNING JOURNEY</h2>
        </div>

        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">JOURNEY.LOG</span>
          </div>

          <div className="win-body">
            <div className="timeline">
              {journey.map((step) => (
                <article
                  className={step.now ? "tl-item is-now" : "tl-item"}
                  key={step.title}
                >
                  <h3 className="tl-title">{step.title}</h3>
                  <p className="tl-text">{step.text}</p>
                </article>
              ))}
            </div>

            <p className="note">
              Beyond cloud and DevOps I am also interested in AI and machine
              learning, data engineering, big data, cybersecurity and embedded
              systems — the coursework touches all of them.
            </p>

            <div className="btn-row">
              <Link className="btn btn-primary" href="/roadmap">
                SEE THE ROADMAP →
              </Link>
              <Link className="btn btn-ghost" href="/projects">
                ALL PROJECTS
              </Link>
              <Link className="btn btn-ghost" href="/contact">
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}