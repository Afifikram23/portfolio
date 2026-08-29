// ============================================================
// SIJIL — kosong buat masa ini
// Fail: app/certificates/certificates.ts
//
// Selagi array ini kosong, halaman /certificates akan papar kad
// "COMING SOON" sahaja. Tiada sijil palsu dipaparkan.
//
// Bila Afif dapat sijil sebenar, tambah objek baharu, contoh:
//
//   {
//     title: "AWS Certified Cloud Practitioner",
//     issuer: "Amazon Web Services",
//     year: "2027",
//     note: "Foundational cloud concepts, billing and security.",
//     url: "",
//   },
// ============================================================

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  note: string;
  url: string;
};

export const certificates: Certificate[] = [];

// Sijil yang sedang disasarkan. Ini BUKAN sijil yang sudah dimiliki —
// ia dipapar sebagai "COMING SOON" supaya jelas dan jujur.
export type Target = {
  title: string;
  issuer: string;
};

export const targets: Target[] = [
  { title: "Linux Foundation — Linux Essentials", issuer: "Planned" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Planned" },
  { title: "Docker Foundations", issuer: "Planned" },
  { title: "AWS Certified Solutions Architect – Associate", issuer: "Planned" },
];