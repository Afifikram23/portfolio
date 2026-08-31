// ============================================================
// DATA SEMUA PROJEK
// Fail: app/projects/projects.ts
//
// Nak tambah projek baharu? Tambah satu objek dalam senarai
// di bawah. Halaman projeknya akan wujud sendiri di
// /projects/<slug>. Tak perlu buat fail baharu.
//
// TIGA MEDAN PENTING:
//
//   category  — "CLOUD & DEVOPS" | "WEB DEVELOPMENT" | "DATABASES"
//               Dipapar sebagai tag di halaman /projects dan
//               dipakai oleh penapis kategori.
//
//   track     — "roadmap"    : sebahagian daripada lima projek
//                              utama di halaman /roadmap
//               "supporting" : projek sokongan. Muncul di
//                              /projects sahaja, bukan di /roadmap.
//
//   placeholder — true bermakna kad "COMING SOON" yang tidak
//               boleh diklik dan tiada halaman butiran. Guna ini
//               untuk kategori yang belum ada projek sebenar.
//               JANGAN reka projek palsu; guna placeholder.
// ============================================================

import { site } from "../site";

export type Status = "DONE" | "IN PROGRESS" | "PLANNED";

export type Category = "CLOUD & DEVOPS" | "WEB DEVELOPMENT" | "DATABASES";

export type Track = "roadmap" | "supporting";

export type Project = {
  slug: string; // alamat halaman: /projects/<slug>
  phase: string; // contoh: "PROJECT #1"
  title: string;
  status: Status;
  category: Category;
  track: Track;
  summary: string;
  goals: string[];
  stack: string[];
  repo: string; // pautan GitHub. Biarkan "" kalau repo belum wujud.
  placeholder?: boolean; // true = kad COMING SOON, tiada halaman
};

export const projects: Project[] = [
  // ----------------------------------------------------------
  // LIMA PROJEK UTAMA — inilah roadmap Cloud & DevOps
  // ----------------------------------------------------------
  {
    slug: "linux-server-lab",
    phase: "PROJECT #1",
    title: "LINUX SERVER LAB",
    status: "IN PROGRESS",
    category: "CLOUD & DEVOPS",
    track: "roadmap",
    summary:
      "A hands-on Linux lab. Build servers from scratch, manage users and services, and get properly comfortable working in the terminal.",
    goals: [
      "Install and configure a Linux server in a virtual machine",
      "Manage users, groups and file permissions correctly",
      "Set up SSH key authentication and basic firewall rules",
      "Serve a website with Nginx and manage it through systemd",
      "Write shell scripts to automate the repetitive parts",
    ],
    stack: ["Ubuntu Server", "Bash", "SSH", "Nginx", "systemd"],
    repo: "",
  },
  {
    slug: "docker",
    phase: "PROJECT #2",
    title: "DOCKER CONTAINERS",
    status: "PLANNED",
    category: "CLOUD & DEVOPS",
    track: "roadmap",
    summary:
      "Package applications into containers so they behave exactly the same on my laptop and on a production server.",
    goals: [
      "Write Dockerfiles for a real application",
      "Run multi-container setups with Docker Compose",
      "Understand images, layers, volumes and networking",
      "Build small images and push them to a registry",
    ],
    stack: ["Docker", "Docker Compose", "Docker Hub", "Linux"],
    repo: "",
  },
  {
    slug: "ci-cd",
    phase: "PROJECT #3",
    title: "CI/CD PIPELINE",
    status: "PLANNED",
    category: "CLOUD & DEVOPS",
    track: "roadmap",
    summary:
      "Automate the boring part. Every push should build, test and deploy itself without me touching anything.",
    goals: [
      "Build a pipeline with GitHub Actions",
      "Run automated tests on every pull request",
      "Build and publish a Docker image from the pipeline",
      "Deploy automatically to a server when a branch is merged",
    ],
    stack: ["GitHub Actions", "Docker", "Bash", "Git"],
    repo: "",
  },
  {
    slug: "aws-terraform",
    phase: "PROJECT #4",
    title: "AWS + TERRAFORM INFRASTRUCTURE",
    status: "PLANNED",
    category: "CLOUD & DEVOPS",
    track: "roadmap",
    summary:
      "Move into the cloud and stop clicking around in a console. Infrastructure written as code and tracked in Git.",
    goals: [
      "Learn the core AWS services: EC2, S3, VPC and IAM",
      "Define infrastructure with Terraform instead of by hand",
      "Handle remote state, variables and reusable modules",
      "Destroy everything and rebuild it from code alone",
    ],
    stack: ["AWS", "Terraform", "EC2", "S3", "IAM"],
    repo: "",
  },
  {
    slug: "cloud-devops-platform",
    phase: "PROJECT #5",
    title: "FINAL CLOUD / DEVOPS PLATFORM",
    status: "PLANNED",
    category: "CLOUD & DEVOPS",
    track: "roadmap",
    summary:
      "The capstone. Everything from the earlier projects combined into one platform that provisions, deploys and monitors itself.",
    goals: [
      "Run a containerised application on cloud infrastructure",
      "Provision the entire environment with Terraform",
      "Ship every change through a full CI/CD pipeline",
      "Add monitoring, logging and alerting",
      "Document the architecture clearly enough for anyone to follow",
    ],
    stack: [
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Prometheus",
    ],
    repo: "",
  },

  // ----------------------------------------------------------
  // PROJEK SOKONGAN — bukan sebahagian roadmap
  //
  // Yang di bawah ini projek SEBENAR: laman web yang sedang anda
  // baca sekarang. Kalau Afif tak mahu ia disenaraikan, padam
  // sahaja objek ini — tiada fail lain perlu diubah.
  // ----------------------------------------------------------
  {
    slug: "portfolio-site",
    phase: "SUPPORTING",
    title: "THIS PORTFOLIO SITE",
    status: "IN PROGRESS",
    category: "WEB DEVELOPMENT",
    track: "supporting",
    summary:
      "The site you are reading. Built from scratch to have somewhere honest to document the roadmap — and to learn the front end well enough to deploy and automate it later.",
    goals: [
      "Build the whole site with Next.js and plain CSS, no UI framework",
      "Keep every page responsive without a grid library",
      "Drive all content from typed data files instead of hard-coded markup",
      "Use it later as the deployment target for the CI/CD project",
    ],
    stack: ["Next.js", "TypeScript", "React", "Plain CSS"],
    repo: site.repo,
  },

  // ----------------------------------------------------------
  // KAD "COMING SOON" — bukan projek, cuma tempat kosong yang
  // jujur untuk kategori yang belum ada apa-apa lagi.
  // Bila projek sebenar wujud, ganti objek ini sepenuhnya.
  // ----------------------------------------------------------
  {
    slug: "databases-coming-soon",
    phase: "SUPPORTING",
    title: "DATABASE PROJECT",
    status: "PLANNED",
    category: "DATABASES",
    track: "supporting",
    summary:
      "Nothing here yet. A database project will appear once I build one that supports the infrastructure work — most likely the data layer behind a containerised application.",
    goals: [],
    stack: [],
    repo: "",
    placeholder: true,
  },
];

// ----------------------------------------------------------
// SENARAI TERPILIH — supaya halaman lain tak perlu menapis sendiri
// ----------------------------------------------------------

// Lima projek roadmap, mengikut susunan.
export const roadmapProjects = projects.filter(
  (project) => project.track === "roadmap"
);

// Projek yang benar-benar ada halaman butiran sendiri.
export const realProjects = projects.filter(
  (project) => project.placeholder !== true
);

// Semua kategori yang wujud dalam senarai di atas, ikut turutan
// keutamaan. Dipakai oleh butang penapis di halaman /projects.
export const categories: Category[] = [
  "CLOUD & DEVOPS",
  "WEB DEVELOPMENT",
  "DATABASES",
];