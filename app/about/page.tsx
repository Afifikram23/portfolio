// ============================================================
// HALAMAN ABOUT — "/about"
// Fail: app/about/page.tsx
//
// Semua maklumat di sini adalah fakta sebenar yang diberi oleh Afif.
// Tiada kelayakan, pengalaman kerja atau sijil direka.
// Bebas untuk disunting bila-bila masa.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Afif Ikram — computer engineering student at UTeM, learning cloud and DevOps by building real projects.",
};

const courses = [
  "Cloud Computing",
  "Big Data",
  "Database Systems",
  "Information Security",
  "Artificial Intelligence",
  "Machine Learning",
  "Python Programming",
  "C++",
  "Computer Pattern Recognition",
];

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">WHO IS BEHIND THIS</p>
        <h1 className="section-title">ABOUT ME</h1>
        <p className="section-sub">
          A short, honest version. No buzzwords, no experience I do not have
          yet.
        </p>
      </header>

      <section className="section">
        <div className="about-grid">
          {/* ---------- CERITA ---------- */}
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">ABOUT_ME.TXT</span>
            </div>

            <div className="win-body prose">
              <p>
                I am Afif Ikram, a computer engineering student who is working
                towards a career in cloud and DevOps engineering.
              </p>

              <p>
                What pulled me in was the infrastructure side of things — the
                part that runs underneath the application. How a server is set
                up, how software gets packaged so it runs the same everywhere,
                and how all of it can be deployed without someone doing it by
                hand every time. That is the work I want to do.
              </p>

              <p>
                My approach is simple: pick one thing, build it properly, and
                write down what I learned. I would rather have five projects I
                can explain line by line than twenty tutorials I only followed
                along with. Everything on this site is either something I have
                built, something I am building right now, or something clearly
                marked as planned.
              </p>

              <p>
                Right now I am at the beginning of that path. I am comfortable
                in a Linux terminal, I use Git for everything, and I am working
                through my roadmap one project at a time. This site is part of
                that — I built it from scratch, no templates and no CSS
                framework.
              </p>

              <div className="btn-row">
                <Link className="btn btn-primary" href="/projects">
                  SEE WHAT I AM BUILDING →
                </Link>
              </div>
            </div>
          </div>

          {/* ---------- PENDIDIKAN ---------- */}
          <div className="win">
            <div className="win-bar">
              <span className="win-dots" aria-hidden="true">
                <span className="win-dot" />
                <span className="win-dot is-yellow" />
                <span className="win-dot is-turq" />
              </span>
              <span className="win-title">EDUCATION.TXT</span>
            </div>

            <div className="win-body">
              <h2 className="edu-school">
                Universiti Teknikal Malaysia Melaka (UTeM)
              </h2>
              <p className="edu-degree">
                Bachelor of Computer Engineering
                <br />
                Faculty of Electronics and Computer Engineering
              </p>

              <div className="edu-meta">
                <p>
                  <strong>LOCATION</strong> — Melaka, Malaysia
                </p>
                <p>
                  <strong>EXPECTED GRADUATION</strong> — 2028
                </p>
                <p>
                  <strong>CGPA</strong> — 3.45 / 4.00
                </p>
              </div>

              <p className="foot-label">RELEVANT COURSEWORK</p>
              <div className="chip-list">
                {courses.map((course) => (
                  <span className="tag" key={course}>
                    {course}
                  </span>
                ))}
              </div>

              <p className="note">
                My degree covers a wide range — AI, data, security, embedded
                systems. Cloud and DevOps is the direction I chose to go deep
                in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PERJALANAN BELAJAR ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">HOW I GOT HERE</p>
          <h2 className="section-title">LEARNING JOURNEY</h2>
          <p className="section-sub">
            Where I started, where I am, and where this is going.
          </p>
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
              <div className="tl-item">
                <h3 className="tl-title">STARTED WITH CODE</h3>
                <p className="tl-text">
                  University coursework got me writing Python and C++, and
                  working with databases. Useful, but I kept wondering what
                  happens to code after it is written.
                </p>
              </div>

              <div className="tl-item">
                <h3 className="tl-title">FOUND THE INFRASTRUCTURE SIDE</h3>
                <p className="tl-text">
                  Cloud computing and big data classes showed me the layer
                  underneath — servers, storage, and the systems that keep
                  everything running. That is where I wanted to be.
                </p>
              </div>

              <div className="tl-item is-now">
                <h3 className="tl-title">BUILDING THE FOUNDATION — NOW</h3>
                <p className="tl-text">
                  Living in the Linux terminal, setting up my own server, and
                  documenting everything publicly. This portfolio is where that
                  record lives.
                </p>
              </div>

              <div className="tl-item">
                <h3 className="tl-title">NEXT: CONTAINERS AND AUTOMATION</h3>
                <p className="tl-text">
                  Docker, then CI/CD pipelines, then AWS with Terraform. Each
                  one becomes a project on the roadmap with its own write-up.
                </p>
              </div>

              <div className="tl-item">
                <h3 className="tl-title">THE GOAL</h3>
                <p className="tl-text">
                  An internship or junior role where I can work on real
                  infrastructure alongside people who have done this longer than
                  I have.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}