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

  // Identiti utama tapak ini. Dipakai di navbar, hero, footer,
  // metadata dan gambar perkongsian. Tukar di sini sahaja.
  role: "Cloud & DevOps Engineer in Training",

  // Alamat sebenar tapak ini. Ditulis SEKALI di sini sahaja,
  // kemudian dipakai oleh metadataBase, canonical dan openGraph
  // dalam app/layout.tsx. Jangan letak garis miring di hujung.
  url: "https://afiflabs.com",

  email: "afifikramm@gmail.com",
  github: "https://github.com/Afifikram23",
  linkedin: "https://www.linkedin.com/in/afif-ikram-a153b527a",
  repo: "https://github.com/Afifikram23/portfolio",
  tagline: "From bare metal to the cloud. One project at a time.",
  intro:
    "I am building towards cloud and DevOps engineering through real, hands-on projects — starting at the Linux terminal and working up to automated cloud infrastructure.",
};

export type NavLink = {
  href: string;
  label: string;
};

// Susunan ini yang dipakai oleh navbar DAN footer.
// Tambah atau ubah di sini sahaja — kedua-duanya ikut.
export const navLinks: NavLink[] = [
  { href: "/", label: "HOME" },
  { href: "/roadmap", label: "CLOUD & DEVOPS ROADMAP" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/skills", label: "SKILLS" },
  { href: "/certificates", label: "CERTIFICATES" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];