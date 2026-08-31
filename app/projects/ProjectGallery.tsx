// ============================================================
// GALERI PROJEK + PENAPIS KATEGORI
// Fail: app/projects/ProjectGallery.tsx
//
// Kenapa fail berasingan? Penapis perlu useState, jadi ia mesti
// komponen klien. Kalau kita letak "use client" terus dalam
// app/projects/page.tsx, eksport metadata di sana akan hilang.
// Jadi page.tsx kekal komponen pelayan, dan bahagian yang perlu
// interaktif sahaja diasingkan ke sini.
//
// CARA PENAPIS BEKERJA:
// Kad yang tidak sepadan TIDAK dibuang dari DOM — ia hanya
// disembunyikan dengan kelas .is-hidden. Ini penting sebab
// app/components/Motion.tsx sudah memerhati kad-kad ini untuk
// animasi scroll. Kalau kita buang dan pasang semula elemennya,
// animasi itu akan tersasar.
// ============================================================

"use client";

import Link from "next/link";
import { useState } from "react";

import { categories, type Category, type Project, type Status } from "./projects";

type Props = {
  projects: Project[];
};

// "ALL" bukan kategori sebenar — ia pilihan tambahan pada penapis.
type Filter = Category | "ALL";

function statusClass(status: Status) {
  if (status === "DONE") {
    return "status-pill is-done";
  }
  if (status === "IN PROGRESS") {
    return "status-pill is-active";
  }
  return "status-pill";
}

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

export default function ProjectGallery({ projects }: Props) {
  const [filter, setFilter] = useState<Filter>("ALL");

  const options: Filter[] = ["ALL", ...categories];

  // Bilangan projek dalam setiap kategori, untuk label butang.
  function countFor(option: Filter) {
    if (option === "ALL") {
      return projects.length;
    }
    return projects.filter((project) => project.category === option).length;
  }

  const shown = projects.filter(
    (project) => filter === "ALL" || project.category === filter
  );

  return (
    <>
      {/* ---------- BUTANG PENAPIS ---------- */}
      <div className="filter-row" role="group" aria-label="Filter projects by category">
        {options.map((option) => {
          const on = filter === option;

          return (
            <button
              className={on ? "filter-btn is-on" : "filter-btn"}
              type="button"
              key={option}
              aria-pressed={on}
              onClick={() => setFilter(option)}
            >
              {option}
              <span className="filter-count">{countFor(option)}</span>
            </button>
          );
        })}
      </div>

      {/* ---------- KAD PROJEK ---------- */}
      <div className="proj-list">
        {projects.map((project, index) => {
          const visible = filter === "ALL" || project.category === filter;
          const hidden = visible ? "" : " is-hidden";

          // Isi kad sama untuk kedua-dua jenis. Bezanya cuma
          // bungkusan: satu boleh diklik, satu lagi tidak.
          const inner = (
            <>
              <span className="proj-index" aria-hidden="true">
                {index + 1}
              </span>

              <span className="proj-main">
                <span className="proj-phase">{project.phase}</span>
                <span className="proj-title">{project.title}</span>
                <span className="proj-summary">{project.summary}</span>

                <span className="tag-row">
                  <span className={categoryClass(project.category)}>
                    {project.category}
                  </span>

                  {project.stack.map((tool) => (
                    <span className="tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </span>
              </span>

              <span className="proj-side">
                <span className={statusClass(project.status)}>
                  {project.status}
                </span>

                {project.placeholder ? (
                  <span className="status-pill is-soon">COMING SOON</span>
                ) : (
                  <span className="proj-go">OPEN →</span>
                )}
              </span>
            </>
          );

          if (project.placeholder) {
            return (
              <article
                className={`proj-card is-placeholder${hidden}`}
                key={project.slug}
              >
                {inner}
              </article>
            );
          }

          return (
            <Link
              className={`proj-card${hidden}`}
              href={`/projects/${project.slug}`}
              key={project.slug}
            >
              {inner}
            </Link>
          );
        })}
      </div>

      {/* Hanya muncul kalau satu kategori benar-benar kosong. */}
      {shown.length === 0 ? (
        <p className="note">
          No projects in this category yet. Try another filter.
        </p>
      ) : null}
    </>
  );
}
