// ============================================================
// SENARAI KEMAHIRAN — satu sumber untuk /skills dan halaman utama
// Fail: app/skills/skills.ts
//
// DUA KUMPULAN:
//
//   skills            — kemahiran TERAS Cloud & DevOps. Inilah
//                       identiti utama tapak ini. Setiap satu ada
//                       bar kemajuan dan status yang jujur.
//
//   supportingSkills  — kemahiran SOKONGAN (web, pangkalan data).
//                       Sengaja TIADA bar dan TIADA tahap, sebab
//                       Afif belum tetapkan tahap untuk yang ini
//                       dan kita tak reka sendiri.
//
// Nak tukar status kemahiran teras? Tukar nilai "level" sahaja:
//   "LEARNING NOW" = sedang belajar sekarang
//   "BASICS"       = sudah tahu asas
//   "NEXT UP"      = belum mula, dalam barisan
// ============================================================

export type Level = "BASICS" | "LEARNING NOW" | "NEXT UP";

export type Skill = {
  name: string;
  icon: string;
  desc: string;
  level: Level;
  topics: string[];
};

// ------------------------------------------------------------
// KEMAHIRAN TERAS — CLOUD & DEVOPS
// Susunan di bawah mengikut turutan pembelajaran.
// ------------------------------------------------------------
export const skills: Skill[] = [
  {
    name: "LINUX",
    icon: "🐧",
    desc: "Working in the terminal on Ubuntu Server: the file system, permissions, users, services and reading logs when something breaks.",
    level: "LEARNING NOW",
    topics: ["Bash", "systemd", "SSH", "Permissions"],
  },
  {
    name: "NETWORKING",
    icon: "🌐",
    desc: "The basics I need before touching the cloud: IP addressing, ports, DNS, firewalls and how a request actually reaches a server.",
    level: "BASICS",
    topics: ["TCP/IP", "DNS", "Ports", "Firewall"],
  },
  {
    name: "DOCKER",
    icon: "📦",
    desc: "Packaging an application and everything it needs into a container so it runs the same way on my laptop and on a server.",
    level: "NEXT UP",
    topics: ["Images", "Compose", "Volumes", "Registry"],
  },
  {
    name: "GIT & GITHUB",
    icon: "🔀",
    desc: "Version control for everything I build: branches, commits with a clear history, and hosting my work in the open.",
    level: "BASICS",
    topics: ["Branching", "Commits", "Pull requests", "Remotes"],
  },
  {
    name: "CI/CD",
    icon: "🔁",
    desc: "Automating the boring part: build, test and ship on every push instead of doing it by hand.",
    level: "NEXT UP",
    topics: ["GitHub Actions", "Pipelines", "Automated tests"],
  },
  {
    name: "AWS",
    icon: "☁️",
    desc: "Running things on real cloud infrastructure — compute, storage, and keeping access locked down properly.",
    level: "NEXT UP",
    topics: ["EC2", "S3", "IAM", "VPC"],
  },
  {
    name: "TERRAFORM",
    icon: "🏗️",
    desc: "Describing infrastructure as code so an environment can be rebuilt from a file instead of from memory.",
    level: "NEXT UP",
    topics: ["HCL", "State", "Modules", "Plan & apply"],
  },
];

// ------------------------------------------------------------
// KEMAHIRAN SOKONGAN
//
// Sengaja tiada medan "level". Ini bukan laluan kerjaya Afif —
// ia alat yang menyokong kerja infrastruktur. Jangan tambah bar
// kemajuan di sini melainkan Afif sendiri yang tetapkan tahapnya.
// ------------------------------------------------------------
export type SupportingSkill = {
  name: string;
  icon: string;
  desc: string;
  topics: string[];
};

export const supportingSkills: SupportingSkill[] = [
  {
    name: "WEB DEVELOPMENT",
    icon: "🖥️",
    desc: "Enough front-end to build and maintain this site, and to have something real to containerise, deploy and automate later.",
    topics: ["Next.js", "TypeScript", "React", "Plain CSS"],
  },
  {
    name: "DATABASES",
    icon: "🗄️",
    desc: "Coursework foundations in database systems. Useful as the data layer behind an application, not as a career path on its own.",
    topics: ["SQL", "Schema design", "Relational basics"],
  },
  {
    name: "PROGRAMMING",
    icon: "⌨️",
    desc: "Python and C++ from my engineering coursework. Mostly used here for scripting and automation rather than application development.",
    topics: ["Python", "C++", "Scripting"],
  },
];

// Lebar bar kemajuan dan nama kelas warna untuk setiap tahap.
export function levelStyle(level: Level): { width: string; className: string } {
  if (level === "BASICS") {
    return { width: "62%", className: "bar-fill" };
  }
  if (level === "LEARNING NOW") {
    return { width: "40%", className: "bar-fill is-learning" };
  }
  return { width: "12%", className: "bar-fill is-next" };
}