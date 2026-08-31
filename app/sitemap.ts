// ============================================================
// SITEMAP — senarai halaman untuk Google
// Fail: app/sitemap.ts
//
// Fail ini menjana https://afiflabs.com/sitemap.xml sendiri.
// Ia memberitahu Google setiap halaman yang wujud pada tapak
// ini, supaya Google tak perlu meneka atau mencari sendiri.
//
// PENTING: senarai halaman TIDAK ditulis tangan di sini. Ia
// diambil dari navLinks (app/site.ts) dan realProjects
// (app/projects/projects.ts). Jadi bila awak tambah halaman
// baharu pada navbar, sitemap ini ikut automatik — tak perlu
// ingat untuk kemas kini fail ini.
//
// Kad "coming soon" tidak masuk, sebab ia guna realProjects
// yang memang tak termasuk placeholder.
// ============================================================

import type { MetadataRoute } from "next";

import { site, navLinks } from "./site";
import { realProjects } from "./projects/projects";

// Keutamaan setiap halaman di mata Google, 0 hingga 1.
// Ini cuma cadangan kepada Google, bukan arahan — tapi ia
// membantu Google faham halaman mana teras dan mana sampingan.
const PRIORITY: Record<string, number> = {
  "/": 1,
  "/roadmap": 0.9,
  "/projects": 0.9,
  "/skills": 0.8,
  "/about": 0.7,
  "/certificates": 0.6,
  "/contact": 0.6,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 1. Semua halaman utama, terus dari senarai navbar.
  const pages: MetadataRoute.Sitemap = navLinks.map((link) => ({
    url: `${site.url}${link.href === "/" ? "" : link.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: PRIORITY[link.href] ?? 0.6,
  }));

  // 2. Setiap halaman butiran projek yang benar-benar wujud.
  const details: MetadataRoute.Sitemap = realProjects.map((project) => ({
    url: `${site.url}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...details];
}