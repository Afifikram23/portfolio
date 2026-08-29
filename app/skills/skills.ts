// ============================================================
// SENARAI KEMAHIRAN — satu sumber untuk /skills dan halaman utama
// Fail: app/skills/skills.ts
//
// Nak tukar status? Tukar nilai "level" sahaja:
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
  {
    name: "GIT & GITHUB",
    icon: "🔀",
    desc: "Version control for everything I build: branches, commits with a clear history, and hosting my work in the open.",
    level: "BASICS",
    topics: ["Branching", "Commits", "Pull requests", "Remotes"],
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