// ============================================================
// HALAMAN PROJECTS — "/projects"
// Fail: app/projects/page.tsx
//
// Satu galeri untuk SEMUA projek, dengan tag kategori pada
// setiap kad. Cloud & DevOps ialah kategori utama; Web
// Development dan Databases hanya sokongan.
//
// Fail ini kekal komponen pelayan supaya eksport metadata di
// bawah berfungsi. Bahagian penapis yang perlu useState duduk
// dalam app/projects/ProjectGallery.tsx.
//
// Untuk turutan roadmap yang kemas, lihat /roadmap.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

import ProjectGallery from "./ProjectGallery";
import { projects, roadmapProjects } from "./projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project in one place — the Cloud and DevOps roadmap plus the supporting web and database work behind it.",
};

export default function ProjectsPage() {
  const done = roadmapProjects.filter((item) => item.status === "DONE").length;

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">EVERYTHING I HAVE BUILT</p>
        <h1 className="section-title">PROJECTS</h1>
        <p className="section-sub">
          One gallery, every project. Cloud and DevOps is the main line of work
          — {done} of {roadmapProjects.length} roadmap stages finished so far.
          Web and database projects appear here too, but only as support for
          the infrastructure work.
        </p>

        <div className="btn-row">
          <Link className="btn btn-primary" href="/roadmap">
            SEE THE ROADMAP IN ORDER →
          </Link>
        </div>
      </header>

      <div className="section">
        <ProjectGallery projects={projects} />

        <p className="note">
          Repository links appear on a project page once that project is
          actually built and pushed. Empty is honest. Cards marked COMING SOON
          are placeholders, not work in progress.
        </p>
      </div>
    </>
  );
}