// ============================================================
// HALAMAN UTAMA — "/"
// Fail: app/page.tsx
//
// Fokus halaman ini satu sahaja: Cloud & DevOps. Web dan
// pangkalan data TIDAK dipapar sebagai laluan kerjaya berasingan
// di sini — ia disebut sebagai sokongan di /about dan /skills.
// ============================================================

import Link from "next/link";
import Image from "next/image";

import CrtTyper from "./components/CrtTyper";
import { site } from "./site";
import { skills } from "./skills/skills";
import { roadmapProjects } from "./projects/projects";

// Tangga pendek dari Linux ke cloud. Versi penuh ada di /roadmap.
const path = [
  {
    step: "01",
    title: "Linux and the terminal",
    text: "Learn the machine first: file systems, permissions, services, SSH and reading logs when something breaks.",
    now: true,
  },
  {
    step: "02",
    title: "Containers",
    text: "Package an application with Docker so it runs identically on a laptop and on a server.",
    now: false,
  },
  {
    step: "03",
    title: "Pipelines",
    text: "Automate build, test and deploy with GitHub Actions so shipping stops being a manual job.",
    now: false,
  },
  {
    step: "04",
    title: "Cloud infrastructure",
    text: "Move onto AWS and describe the whole environment as Terraform code instead of console clicks.",
    now: false,
  },
];

export default function HomePage() {
  // Empat kemahiran pertama sahaja untuk pratonton di halaman utama.
  const preview = skills.slice(0, 4);

  // Cari projek roadmap yang sedang berjalan (kalau ada).
  const active = roadmapProjects.find((item) => item.status === "IN PROGRESS");
  const done = roadmapProjects.filter((item) => item.status === "DONE").length;

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">{site.role}</p>

          {/* Kesan glitch: dua salinan teks dilukis oleh CSS
              (::before sian, ::after rose) di belakang teks putih
              ini. Salinan itu ambil teksnya dari data-text — jadi
              KALAU AWAK TUKAR AYAT DI BAWAH, TUKAR data-text SEKALI.
              Nak buang kesan ini? Buang perkataan "glitch" dan
              atribut data-text sahaja. */}
          <h1 className="hero-title glitch" data-text="Hey, I'm Afif.">
            <span className="glitch-inner">
              Hey, I&apos;m Afif<span className="dot">.</span>
            </span>
          </h1>

          <p className="hero-lead">{site.intro}</p>

          <p className="hero-note">
            Computer engineering student. I started at the Linux terminal and I
            am working my way up through containers, pipelines and cloud
            infrastructure — one project at a time, all of it documented here.
          </p>

          <div className="btn-row">
            <Link className="btn btn-primary" href="/roadmap">
              ▶ VIEW MY ROADMAP
            </Link>
            <Link className="btn btn-ghost" href="/projects">
              VIEW PROJECTS
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              CONTACT
            </Link>
          </div>
        </div>

        {/* ---------- ILUSTRASI CRT (semuanya CSS) ---------- */}
        <div className="hero-art">
          <div className="starburst" aria-hidden="true" />

          {/* ---------- DUA KAD ID ----------
              Dua keping gambar Afif, dilayan macam dua pas
              keselamatan yang dilekatkan pada monitor.

              Kad pertama menyandar pada bucu KIRI ATAS monitor.
              Kad kedua pada tepi KANAN dan lebih rendah sedikit —
              sengaja tidak sebaris, dan senget arah bertentangan,
              supaya ia nampak macam dua kad berasingan dan bukan
              satu kad yang tersalah cetak dua kali.

              Failnya:
                public/afif-card-1.jpg  — kad kiri, tangan betulkan tali leher
                public/afif-card-2.jpg  — kad kanan, tangan bersilang

              NAMA FAIL SENGAJA BAHARU. Nama lama (afif-home.jpg)
              tersangkut dalam cache pengoptimum gambar Next.js dan
              terus memaparkan versi lama walaupun failnya sudah
              ditukar. Nama baharu = alamat baharu = tiada cache.

              Kedudukan kedua-duanya ditetapkan dalam globals.css
              seksyen 24.2, bukan di sini.

              Warna duotone dibuat sepenuhnya oleh CSS, jadi awak
              boleh tukar gambar bila-bila tanpa edit gambar dulu. */}
          <div className="crt-wrap">
            {/* .id-stack duduk DALAM .crt-wrap, bukan di luar.
                Sebabnya lebar kawasan ilustrasi berubah-ubah ikut
                saiz skrin, tetapi monitor sentiasa 360px. Jadi
                kalau kad diukur dari tepi monitor, jarak antara
                kad dan monitor kekal sama pada semua skrin. Kalau
                diukur dari tepi kawasan, kad akan terapung jauh
                pada skrin besar. */}
            <div className="id-stack">
              <figure className="id-badge">
                <span className="id-punch" aria-hidden="true" />

                <div className="id-photo">
                  <Image
                    className="id-img"
                    src="/afif-card-1.jpg"
                    alt="Afif Ikram"
                    width={420}
                    height={520}
                    priority
                  />
                </div>

                {/* Nama sahaja. Peranan dan tahun sengaja dibuang —
                    kedua-duanya sudah ada dalam teks hero di sebelah,
                    dan mengulanginya di sini buat kad nampak sesak. */}
                <figcaption className="id-meta">
                  <span className="id-name">AFIF IKRAM</span>
                </figcaption>
              </figure>

              {/* Kad kedua tiada nama — nama yang sama dua kali
                  nampak macam silap. Ia cuma satu lagi bingkai
                  daripada sesi gambar yang sama, jadi labelnya
                  nombor bingkai. */}
              <figure className="id-badge is-back">
                <span className="id-punch" aria-hidden="true" />

                <div className="id-photo">
                  <Image
                    className="id-img"
                    src="/afif-card-2.jpg"
                    alt=""
                    width={420}
                    height={520}
                  />
                </div>

                <figcaption className="id-meta">
                  <span className="id-serial">FRAME 02</span>
                </figcaption>
              </figure>
            </div>

            <div className="crt" aria-hidden="true">
              <div className="crt-screen">
                <div className="crt-lines" />
                {/* Teks terminal ditaip sendiri — lihat
                    app/components/CrtTyper.tsx untuk ubah ayatnya. */}
                <CrtTyper />
              </div>

              <div className="crt-knobs">
                <span className="crt-knob" />
                <span className="crt-knob is-yellow" />
                <span className="crt-brand">AFIF LABS</span>
              </div>
            </div>

            <div className="crt-stand" aria-hidden="true" />
            <div className="crt-base" aria-hidden="true" />

            <div className="rig" aria-hidden="true">
              <div className="tower">
                <div className="tower-vent" />
                <div className="tower-slot" />
                <div className="tower-btn" />
              </div>

              <div className="keyboard">
                <div className="key-row" />
                <div className="key-row" />
                <div className="key-row" />
              </div>
            </div>

            <p className="res-badge">
              BEST RUN ON
              <br />
              LINUX
              <br />
              KERNEL 6.x
            </p>
          </div>
        </div>
      </section>

      {/* ---------- RAIL ---------- */}
      <div className="rail">
        <span className="rail-item">LINUX</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">CONTAINERS</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">CI/CD</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">AWS</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">TERRAFORM</span>
        <span className="rail-sep">◆</span>
        <span className="rail-item">AUTOMATE EVERYTHING</span>
      </div>

      {/* ---------- PERJALANAN: LINUX KE CLOUD ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">FROM LINUX TO THE CLOUD</p>
          <h2 className="section-title">HOW I AM LEARNING THIS</h2>
          <p className="section-sub">
            I am not collecting tutorials. Each step below is a real project
            that has to run before I move to the next one.
          </p>
        </div>

        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">PATH.LOG</span>
          </div>

          <div className="win-body">
            <div className="timeline">
              {path.map((item) => (
                <article
                  className={item.now ? "tl-item is-now" : "tl-item"}
                  key={item.step}
                >
                  <h3 className="tl-title">
                    {item.step} — {item.title}
                  </h3>
                  <p className="tl-text">{item.text}</p>
                </article>
              ))}
            </div>

            <div className="btn-row">
              <Link className="btn btn-yellow" href="/roadmap">
                SEE THE FULL ROADMAP →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PRATONTON KEMAHIRAN ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2 className="section-title">SKILLS</h2>
          <p className="section-sub">
            The Cloud and DevOps stack I am building, one layer at a time.
            Nothing here is claimed as mastered — the status is always honest.
          </p>
        </div>

        <div className="mini-grid">
          {preview.map((skill) => (
            <article className="mini-card" key={skill.name}>
              <p className="mini-icon" aria-hidden="true">
                {skill.icon}
              </p>
              <h3 className="mini-name">{skill.name}</h3>
              <p className="mini-desc">{skill.desc}</p>
              <div className="tag-row">
                <span className="tag">{skill.level}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="btn-row">
          <Link className="btn btn-yellow" href="/skills">
            SEE ALL SKILLS →
          </Link>
        </div>
      </section>

      {/* ---------- STATUS SEMASA ---------- */}
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">STATUS.LOG</p>
          <h2 className="section-title">RIGHT NOW</h2>
        </div>

        <div className="win">
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true">
              <span className="win-dot" />
              <span className="win-dot is-yellow" />
              <span className="win-dot is-turq" />
            </span>
            <span className="win-title">CURRENT_STATUS.TXT</span>
          </div>

          <div className="win-body">
            <div className="now-panel">
              <div className="now-item">
                <p className="now-label">LEARNING</p>
                <p className="now-value">Linux &amp; the terminal</p>
                <p className="now-text">
                  Getting comfortable on Ubuntu Server before moving up the
                  stack.
                </p>
              </div>

              <div className="now-item">
                <p className="now-label">BUILDING</p>
                <p className="now-value">
                  {active ? active.title : "Next project loading"}
                </p>
                <p className="now-text">
                  {active
                    ? active.summary
                    : "Picking up the next project on the roadmap."}
                </p>
              </div>

              <div className="now-item">
                <p className="now-label">ROADMAP</p>
                <p className="now-value">
                  {done} / {roadmapProjects.length} done
                </p>
                <p className="now-text">
                  Five projects that take me from a bare Linux box to a full
                  cloud setup.
                </p>
              </div>
            </div>

            <p className="note">
              This page is updated as I go. If a status looks out of date, the
              roadmap has the details.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT RINGKAS ---------- */}
      <section className="home-contact">
        <div>
          <h2 className="home-contact-title">LET&apos;S TALK.</h2>
          <p className="home-contact-text">
            Looking for an internship or junior role in cloud and DevOps. My
            email is right here — copy it, no forms involved.
          </p>
          <p className="home-contact-email">{site.email}</p>
        </div>

        <div className="btn-row">
          <Link className="btn btn-yellow" href="/contact">
            CONTACT PAGE →
          </Link>
        </div>
      </section>
    </>
  );
}