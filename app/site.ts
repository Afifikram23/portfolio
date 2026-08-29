// ============================================================
// MAKLUMAT TAPAK — satu sumber untuk semua halaman
// Fail: app/site.ts
//
// Tukar emel, GitHub atau LinkedIn di sini sahaja.
// Semua halaman, navbar dan footer ikut automatik.
// ============================================================

export const site = {
  name: "AFIF LABS",
  owner: "Afif Ikram",
  email: "afifikramm@gmail.com",
  github: "https://github.com/Afifikram23",
  linkedin: "https://www.linkedin.com/in/afif-ikram-a153b527a",
  repo: "https://github.com/Afifikram23/portfolio",
  tagline: "From bare metal to the cloud. One project at a time.",
  intro:
    "I am building towards cloud and DevOps engineering through real, hands-on projects.",
};

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/skills", label: "SKILLS" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/certificates", label: "CERTIFICATES" },
  { href: "/contact", label: "CONTACT" },
];